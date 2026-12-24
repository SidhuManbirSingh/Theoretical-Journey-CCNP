export interface BlankSegmentText {
  kind: 'text';
  value: string;
}

export interface BlankSegmentHole {
  kind: 'blank';
  id: string;
  expected: string;
  hint: string;
}

export type LineSegment = BlankSegmentText | BlankSegmentHole;

export interface ParsedBlankLine {
  raw: string;
  indent: string;
  segments: LineSegment[];
}

export interface BlankItem {
  id: string;
  expected: string;
  hint: string;
}

export interface BlankSpec {
  lines: ParsedBlankLine[];
  blanks: BlankItem[];
  wordBank: string[];
}

export function normalizeCommandLines(
  raw: string[] | Record<string, string[]>
): string[] {
  if (Array.isArray(raw)) return raw;
  const out: string[] = [];
  for (const [device, cmds] of Object.entries(raw)) {
    out.push(`! On ${device}`);
    if (Array.isArray(cmds)) {
      out.push(...cmds);
    }
  }
  return out;
}

const BOILERPLATE_LINES = new Set([
  'end',
  'exit',
  'write memory',
  'wr',
  'configure terminal',
  'conf t',
  'reload',
  'no shutdown',
  'no shut',
  'shutdown',
  'address-family ipv4',
  'address-family ipv6',
  'exit-address-family',
]);

const IP_OR_MASK_RE =
  /^(?:\d{1,3}\.){3}\d{1,3}(?:\/\d{1,2})?$|^[0-9a-fA-F:]+::?[0-9a-fA-F:]*(\/\d{1,3})?$/;
const NUMERIC_OR_PARAM_RE =
  /^(?:\d+(?:[-,.:]\d+)*|ef|af\d{2}|cs\d|sha\d+|md5|aes(?:-\w+-\d+)?|gcm-aes-\d+|3des|des|group\d*)$/i;
const KEY_PROTOCOL_TOKENS = new Set([
  'access',
  'trunk',
  'dot1q',
  'nonegotiate',
  'native',
  'allowed',
  'point-to-point',
  'broadcast',
  'non-broadcast',
  'point-to-multipoint',
  'default',
  'originate',
  'metric-type',
  'stub',
  'no-summary',
  'nssa',
  'pre-share',
  'transmit',
  'drop',
  'permit',
  'deny',
  'active',
  'passive',
  'desirable',
  'auto',
  'primary',
  'secondary',
  'bpduguard',
  'loopguard',
  'rootguard',
  'portfast',
  'explicit-null',
  'subnets',
  'multipoint',
  'redirect',
  'shortcut',
  'bypass',
  'sgt',
  'voice',
  'routing',
  'cef',
  'new-model',
  'switchport',
  'aggressive',
  'local',
  'gre',
  'ipsec',
  'dynamic',
  'multicast',
  'unicast',
  'ospf',
  'eigrp',
  'bgp',
  'ldp',
  'bfd',
  'vrf',
]);

interface TokenSpan {
  start: number;
  end: number;
  text: string;
}

function tokenizeLine(trimmed: string): TokenSpan[] {
  const spans: TokenSpan[] = [];
  const re = /"[^"]*"|\S+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(trimmed)) !== null) {
    spans.push({ start: m.index, end: m.index + m[0].length, text: m[0] });
  }
  return spans;
}

function pickBlankIndices(
  spans: TokenSpan[],
  trimmed: string,
  maxPerLine: number
): number[] {
  if (spans.length < 2) return [];
  const lowerLine = trimmed.toLowerCase();
  if (BOILERPLATE_LINES.has(lowerLine)) return [];
  if (trimmed.startsWith('!') || trimmed.startsWith('#')) return [];

  const scored: { idx: number; score: number }[] = [];

  for (let i = 0; i < spans.length; i++) {
    const tok = spans[i].text;
    const low = tok.toLowerCase();
    // Never blank the very first command verb unless there's a strong reason (keep context!)
    if (i === 0) continue;
    // Skip punctuation-only tokens
    if (/^[{}()[\],.;:|]+$/.test(tok)) continue;

    if (IP_OR_MASK_RE.test(tok)) {
      scored.push({ idx: i, score: 100 });
    } else if (NUMERIC_OR_PARAM_RE.test(tok)) {
      scored.push({ idx: i, score: 85 });
    } else if (KEY_PROTOCOL_TOKENS.has(low)) {
      scored.push({ idx: i, score: 75 });
    } else if (tok.startsWith('"') && tok.endsWith('"') && tok.length > 4) {
      scored.push({ idx: i, score: 65 });
    }
  }

  // Sort by priority score desc, then later token index desc
  scored.sort((a, b) => b.score - a.score || b.idx - a.idx);

  const chosen: number[] = [];
  for (const item of scored) {
    if (chosen.length >= maxPerLine) break;
    // Avoid picking two adjacent tokens when there are plenty of other tokens
    chosen.push(item.idx);
  }

  // Fallback for substantive lines where no keyword rule matched (e.g., `mpls label protocol ldp`)
  if (chosen.length === 0 && spans.length >= 2) {
    const lastIdx = spans.length - 1;
    if (!/^[{}()[\],.;:|]+$/.test(spans[lastIdx].text)) {
      chosen.push(lastIdx);
    }
  }

  return chosen.sort((a, b) => a - b);
}

function seededShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function makeHint(expected: string): string {
  if (expected.length <= 2) return `${expected.length} chars`;
  return `Starts with "${expected[0]}" (${expected.length} chars)`;
}

export function generateLabBlanks(
  lines: string[],
  requiredSyntax: string[],
  seedPrefix: string,
  maxBlanks = 14
): BlankSpec {
  const reqLower = requiredSyntax.map((r) => r.toLowerCase());

  // First pass: score each line so required syntax lines get priority if lab is long
  const lineInfos = lines.map((raw, lineIdx) => {
    const indentMatch = raw.match(/^(\s*)/);
    const indent = indentMatch ? indentMatch[1] : '';
    const trimmed = raw.slice(indent.length);
    const spans = tokenizeLine(trimmed);
    const low = trimmed.toLowerCase();
    const isRequired = reqLower.some((req) => low.includes(req));
    const candidateIndices = pickBlankIndices(spans, trimmed, isRequired ? 2 : 1);
    return { raw, indent, trimmed, spans, isRequired, candidateIndices, lineIdx };
  });

  // Allocate blank budget: prioritize required lines first, then remaining lines
  const selectedByLine = new Map<number, number[]>();
  let totalAssigned = 0;

  for (const passRequired of [true, false]) {
    for (const info of lineInfos) {
      if (totalAssigned >= maxBlanks) break;
      if (info.isRequired !== passRequired) continue;
      if (info.candidateIndices.length === 0) continue;
      const take = info.candidateIndices.slice(0, maxBlanks - totalAssigned);
      if (take.length > 0) {
        selectedByLine.set(info.lineIdx, take);
        totalAssigned += take.length;
      }
    }
  }

  const parsedLines: ParsedBlankLine[] = [];
  const blanks: BlankItem[] = [];
  let blankSeq = 0;

  for (const info of lineInfos) {
    const chosenSet = new Set(selectedByLine.get(info.lineIdx) ?? []);
    if (chosenSet.size === 0 || info.spans.length === 0) {
      parsedLines.push({
        raw: info.raw,
        indent: info.indent,
        segments: [{ kind: 'text', value: info.trimmed }],
      });
      continue;
    }

    const segments: LineSegment[] = [];
    let cursor = 0;
    for (let sIdx = 0; sIdx < info.spans.length; sIdx++) {
      const sp = info.spans[sIdx];
      if (!chosenSet.has(sIdx)) continue;

      if (sp.start > cursor) {
        segments.push({ kind: 'text', value: info.trimmed.slice(cursor, sp.start) });
      }
      blankSeq += 1;
      const id = `${seedPrefix}-b${blankSeq}`;
      const blank: BlankItem = {
        id,
        expected: sp.text,
        hint: makeHint(sp.text),
      };
      blanks.push(blank);
      segments.push({ kind: 'blank', id, expected: sp.text, hint: blank.hint });
      cursor = sp.end;
    }
    if (cursor < info.trimmed.length) {
      segments.push({ kind: 'text', value: info.trimmed.slice(cursor) });
    }

    parsedLines.push({
      raw: info.raw,
      indent: info.indent,
      segments,
    });
  }

  // Deduplicate word bank values while keeping unique options clean
  const uniqueWords = Array.from(new Set(blanks.map((b) => b.expected)));
  const wordBank = seededShuffle(uniqueWords, seedPrefix);

  return { lines: parsedLines, blanks, wordBank };
}

const IFACE_ABBREV: [RegExp, string][] = [
  [/^gigabitethernet(?=\d)/i, 'gi'],
  [/^tengigabitethernet(?=\d)/i, 'te'],
  [/^fastethernet(?=\d)/i, 'fa'],
  [/^loopback(?=\d)/i, 'lo'],
  [/^port-channel(?=\d)/i, 'po'],
  [/^tunnel(?=\d)/i, 'tu'],
  [/^serial(?=\d)/i, 'se'],
  [/^vlan(?=\d)/i, 'vl'],
];

function normalizeCliToken(val: string): string {
  let out = val.trim().toLowerCase().replace(/\s+/g, ' ');
  for (const [re, short] of IFACE_ABBREV) {
    out = out.replace(re, short);
  }
  return out;
}

export function checkBlankAnswer(input: string, expected: string): boolean {
  const a = normalizeCliToken(input);
  const b = normalizeCliToken(expected);
  if (!a) return false;
  return a === b;
}
