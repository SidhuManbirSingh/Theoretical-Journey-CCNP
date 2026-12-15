import { useState, type ReactNode } from 'react';

interface CliBlockProps {
  code: string;
  context?: string;
}

const IOS_KEYWORDS = new Set([
  'configure', 'terminal', 'interface', 'router', 'ospf', 'ospfv3', 'eigrp', 'bgp',
  'ip', 'ipv6', 'address', 'switchport', 'mode', 'trunk', 'access', 'vlan',
  'spanning-tree', 'portfast', 'bpduguard', 'rootguard', 'loopguard', 'mst',
  'channel-group', 'lacp', 'pagp', 'route-map', 'prefix-list', 'access-list',
  'permit', 'deny', 'match', 'set', 'network', 'neighbor', 'area', 'redistribute',
  'standby', 'vrrp', 'glbp', 'nat', 'inside', 'outside', 'overload', 'tunnel',
  'source', 'destination', 'crypto', 'isakmp', 'ikev2', 'ipsec', 'transform-set',
  'policy-map', 'class-map', 'service-policy', 'police', 'shape', 'bandwidth',
  'priority', 'show', 'debug', 'no', 'shutdown', 'vrf', 'definition', 'address-family',
  'aaa', 'new-model', 'tacacs', 'radius', 'zone', 'zone-pair', 'inspect', 'control-plane',
  'monitor', 'session', 'flow', 'record', 'exporter', 'netconf-yang', 'restconf',
  'event', 'manager', 'applet', 'action', 'cli', 'command', 'snmp-server', 'logging',
  'ntp', 'server', 'ptp', 'encapsulation', 'dot1q', 'native', 'allowed', 'passive-interface',
]);

const TOKEN_RE =
  /([A-Za-z0-9_.-]+(?:\([a-zA-Z0-9_-]+\))?#|^[A-Za-z0-9_.-]+>|(?:\d{1,3}\.){3}\d{1,3}(?:\/\d{1,2})?|(?:[0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}(?:\/\d{1,3})?|\b[A-Za-z][A-Za-z0-9_-]*\b)/g;

function highlightLine(line: string, lineIdx: number): ReactNode {
  const trimmed = line.trim();
  if (trimmed.startsWith('!') || trimmed.startsWith('#')) {
    return (
      <span key={lineIdx} className="text-syn-comment">
        {line}
      </span>
    );
  }

  const parts: ReactNode[] = [];
  let lastIndex = 0;
  TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${lineIdx}-${match.index}`;

    if (token.endsWith('#') || token.endsWith('>')) {
      parts.push(
        <span key={key} className="text-syn-prompt">
          {token}
        </span>
      );
    } else if (/^(?:\d{1,3}\.){3}\d{1,3}/.test(token) || token.includes('::')) {
      parts.push(
        <span key={key} className="text-syn-ip">
          {token}
        </span>
      );
    } else if (IOS_KEYWORDS.has(token.toLowerCase())) {
      parts.push(
        <span key={key} className="text-syn-kw font-medium">
          {token}
        </span>
      );
    } else {
      parts.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return <span key={lineIdx}>{parts.length ? parts : line}</span>;
}

export function CliBlock({ code, context = 'IOS-XE CLI' }: CliBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard may be unavailable in non-secure contexts.
    }
  };

  const lines = code.replace(/\n$/, '').split('\n');

  return (
    <div className="my-4 rounded-md border border-line bg-code overflow-hidden shadow-none">
      <div className="h-[34px] px-3 flex items-center justify-between border-b border-line bg-surface">
        <span className="font-mono text-[11.5px] text-muted tracking-tight uppercase">
          {context}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="font-mono text-[11.5px] text-muted hover:text-ink px-2 py-0.5 rounded border border-transparent hover:border-line transition-colors"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto font-mono text-[13px] leading-[1.6] tabular-nums text-ink">
        <code>
          {lines.map((ln, idx) => (
            <span key={idx} className="block">
              {highlightLine(ln, idx)}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
