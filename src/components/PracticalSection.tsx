import { useMemo, useRef, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { PracticalLab } from '../types/study';
import {
  checkBlankAnswer,
  generateLabBlanks,
  normalizeCommandLines,
  type BlankSpec,
} from '../utils/cliBlanks';
import { CliBlock } from './CliBlock';
import { InlineMarkdown } from './InlineMarkdown';
import { MermaidDiagram } from './MermaidDiagram';

interface PracticalSectionProps {
  labs: PracticalLab[];
  isDark: boolean;
}

export function PracticalSection({ labs, isDark }: PracticalSectionProps) {
  const [blankValues, setBlankValues] = useLocalStorage<Record<string, string>>(
    'tj-lab-blanks',
    {}
  );
  const [drafts, setDrafts] = useLocalStorage<Record<string, string>>('tj-lab-drafts', {});
  const [checkedLabs, setCheckedLabs] = useState<Record<string, boolean>>({});
  const [revealedRubric, setRevealedRubric] = useState<Record<string, boolean>>({});
  const [wordBankVisible, setWordBankVisible] = useState<Record<string, boolean>>({});
  const [focusedBlank, setFocusedBlank] = useState<Record<string, string>>({});
  const [hintText, setHintText] = useState<Record<string, string>>({});
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const labSpecs = useMemo(() => {
    const map = new Map<string, { config: BlankSpec; verify: BlankSpec; expectedLines: string[] }>();
    for (const lab of labs) {
      const expectedLines = normalizeCommandLines(lab.evaluation_rubric.expected_commands);
      const config = generateLabBlanks(
        expectedLines,
        lab.evaluation_rubric.required_syntax_elements ?? [],
        lab.id,
        14
      );
      const verify = generateLabBlanks(
        lab.evaluation_rubric.verification_commands ?? [],
        [],
        `${lab.id}-ver`,
        4
      );
      map.set(lab.id, { config, verify, expectedLines });
    }
    return map;
  }, [labs]);

  const setBlank = (blankId: string, val: string) => {
    setBlankValues((prev) => ({ ...prev, [blankId]: val }));
  };

  const focusNextBlank = (labId: string, allBlankIds: string[], currentId: string) => {
    const idx = allBlankIds.indexOf(currentId);
    const nextId = allBlankIds[idx + 1];
    if (nextId) {
      setFocusedBlank((prev) => ({ ...prev, [labId]: nextId }));
      inputRefs.current[nextId]?.focus();
    }
  };

  const handleWordChipClick = (labId: string, word: string, allBlankIds: string[]) => {
    const currentFocus = focusedBlank[labId];
    let targetId =
      currentFocus && allBlankIds.includes(currentFocus)
        ? currentFocus
        : allBlankIds.find((id) => !(blankValues[id] ?? '').trim());
    if (!targetId) targetId = allBlankIds[0];
    if (!targetId) return;

    setBlank(targetId, word);
    // Advance focus to next empty blank after targetId
    const startIdx = allBlankIds.indexOf(targetId);
    const nextEmpty =
      allBlankIds.slice(startIdx + 1).find((id) => !(blankValues[id] ?? '').trim()) ??
      allBlankIds[startIdx + 1];
    if (nextEmpty) {
      setFocusedBlank((prev) => ({ ...prev, [labId]: nextEmpty }));
      inputRefs.current[nextEmpty]?.focus();
    }
  };

  const renderTerminalBlock = (
    labId: string,
    spec: BlankSpec,
    allBlankIds: string[],
    isChecked: boolean,
    label: string
  ) => (
    <div className="rounded-md border border-line bg-code overflow-hidden">
      <div className="px-3.5 py-2 border-b border-line bg-surface flex items-center justify-between">
        <span className="font-mono text-[11.5px] font-medium text-muted uppercase tracking-wider">
          {label}
        </span>
        <span className="font-mono text-[11px] text-muted tabular-nums">
          {spec.blanks.length} {spec.blanks.length === 1 ? 'blank' : 'blanks'}
        </span>
      </div>
      <div className="p-3.5 font-mono text-[12.5px] leading-[1.9] overflow-x-auto space-y-0.5">
        {spec.lines.map((line, lIdx) => (
          <div key={lIdx} className="whitespace-pre">
            {line.indent && <span>{line.indent}</span>}
            {line.segments.map((seg, sIdx) => {
              if (seg.kind === 'text') {
                const isComment = line.raw.trimStart().startsWith('!');
                return (
                  <span key={sIdx} className={isComment ? 'text-muted italic' : 'text-ink'}>
                    {seg.value}
                  </span>
                );
              }

              const val = blankValues[seg.id] ?? '';
              const isCorrect = checkBlankAnswer(val, seg.expected);
              const isFocused = focusedBlank[labId] === seg.id;
              const widthCh = Math.max(seg.expected.length + 2, 7);

              let inputCls =
                'border-line bg-canvas text-ink focus:border-accent';
              if (isChecked) {
                inputCls = isCorrect
                  ? 'border-ok bg-ok-tint text-ok font-semibold'
                  : 'border-bad bg-bad-tint text-bad';
              } else if (isFocused) {
                inputCls = 'border-accent bg-accent-tint text-ink';
              }

              return (
                <span key={seg.id} className="inline-flex items-center align-baseline mx-0.5">
                  <input
                    ref={(el) => {
                      inputRefs.current[seg.id] = el;
                    }}
                    type="text"
                    value={val}
                    aria-label={`CLI blank: ${seg.hint}`}
                    title={
                      isChecked && !isCorrect
                        ? `Expected: ${seg.expected}`
                        : seg.hint
                    }
                    spellCheck={false}
                    autoCapitalize="off"
                    autoCorrect="off"
                    onFocus={() =>
                      setFocusedBlank((prev) => ({ ...prev, [labId]: seg.id }))
                    }
                    onChange={(e) => {
                      setBlank(seg.id, e.target.value);
                      if (isChecked) {
                        setCheckedLabs((prev) => ({ ...prev, [labId]: false }));
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        focusNextBlank(labId, allBlankIds, seg.id);
                      }
                    }}
                    style={{ width: `${widthCh}ch` }}
                    placeholder="____"
                    className={`h-6 px-1.5 rounded border font-mono text-[12.5px] leading-none text-center focus:outline-none transition-colors ${inputCls}`}
                  />
                  {isChecked && !isCorrect && (
                    <span className="ml-1 text-[11px] font-mono text-ok">
                      ({seg.expected})
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section aria-label="Practical CLI Labs" className="space-y-8">
      {labs.map((lab, idx) => {
        const specs = labSpecs.get(lab.id)!;
        const allBlanks = [...specs.config.blanks, ...specs.verify.blanks];
        const allBlankIds = allBlanks.map((b) => b.id);
        const isChecked = Boolean(checkedLabs[lab.id]);
        const isRubricOpen = Boolean(revealedRubric[lab.id]);
        const showBank = wordBankVisible[lab.id] ?? true;
        const draft = drafts[lab.id] ?? '';

        const correctCount = allBlanks.filter((b) =>
          checkBlankAnswer(blankValues[b.id] ?? '', b.expected)
        ).length;
        const filledCount = allBlanks.filter((b) => (blankValues[b.id] ?? '').trim()).length;

        const handleHint = () => {
          const targetId =
            focusedBlank[lab.id] ||
            allBlanks.find((b) => !checkBlankAnswer(blankValues[b.id] ?? '', b.expected))?.id;
          const target = allBlanks.find((b) => b.id === targetId);
          if (!target) return;
          setHintText((prev) => ({
            ...prev,
            [lab.id]: `Hint for active blank: ${target.hint}`,
          }));
          inputRefs.current[target.id]?.focus();
        };

        const handleRevealAll = () => {
          setBlankValues((prev) => {
            const next = { ...prev };
            for (const b of allBlanks) {
              next[b.id] = b.expected;
            }
            return next;
          });
          setCheckedLabs((prev) => ({ ...prev, [lab.id]: true }));
        };

        const handleReset = () => {
          setBlankValues((prev) => {
            const next = { ...prev };
            for (const id of allBlankIds) {
              delete next[id];
            }
            return next;
          });
          setCheckedLabs((prev) => ({ ...prev, [lab.id]: false }));
          setHintText((prev) => ({ ...prev, [lab.id]: '' }));
        };

        return (
          <article
            key={lab.id}
            className="rounded-lg border border-line bg-surface p-6 shadow-none space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
              <div>
                <div className="font-mono text-[11.5px] text-highlight tabular-nums">
                  Lab {idx + 1} / {lab.id}
                </div>
                <h2 className="text-[19px] font-semibold text-ink tracking-tight mt-0.5">
                  {lab.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {allBlanks.length > 0 && (
                  <span
                    className={`font-mono text-[11.5px] px-2 py-0.5 rounded border tabular-nums ${
                      isChecked && correctCount === allBlanks.length
                        ? 'border-ok bg-ok-tint text-ok'
                        : 'border-line bg-canvas text-muted'
                    }`}
                  >
                    {isChecked
                      ? `${correctCount}/${allBlanks.length} correct`
                      : `${filledCount}/${allBlanks.length} filled`}
                  </span>
                )}
                <span className="font-mono text-[11.5px] px-2 py-0.5 rounded border border-line bg-canvas text-muted">
                  {lab.difficulty}
                </span>
              </div>
            </div>

            <div className="text-[15.5px] leading-[1.7] text-prose">
              <InlineMarkdown content={lab.scenario} />
            </div>

            {lab.topology_mermaid && (
              <MermaidDiagram
                chart={lab.topology_mermaid}
                isDark={isDark}
                caption="Lab Topology"
                wide={false}
              />
            )}

            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.05em] text-muted mb-2">
                Task Requirements
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-[14.5px] leading-[1.6] text-prose">
                {lab.task_requirements.map((req, rIdx) => (
                  <li key={rIdx}>
                    <InlineMarkdown content={req} inline />
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Fill-in-the-Blanks Controls */}
            {allBlanks.length > 0 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.05em] text-muted">
                    Fill-in-the-Blanks IOS-XE CLI
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setWordBankVisible((prev) => ({ ...prev, [lab.id]: !showBank }))
                      }
                      className="h-7 px-2.5 rounded border border-line bg-canvas text-[12px] font-medium text-muted hover:text-ink"
                    >
                      {showBank ? 'Hide Word Bank' : 'Show Word Bank'}
                    </button>
                    <button
                      type="button"
                      onClick={handleHint}
                      className="h-7 px-2.5 rounded border border-line bg-canvas text-[12px] font-medium text-muted hover:text-ink"
                    >
                      Hint
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="h-7 px-2.5 rounded border border-line bg-canvas text-[12px] font-medium text-muted hover:text-ink"
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      onClick={handleRevealAll}
                      className="h-7 px-2.5 rounded border border-line bg-canvas text-[12px] font-medium text-muted hover:text-ink"
                    >
                      Fill All
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCheckedLabs((prev) => ({ ...prev, [lab.id]: true }))
                      }
                      className="h-7 px-3 rounded border border-accent bg-accent-tint text-[12px] font-medium text-accent hover:opacity-90"
                    >
                      Check Answers
                    </button>
                  </div>
                </div>

                {hintText[lab.id] && (
                  <div className="text-[12.5px] font-mono text-highlight px-3 py-1.5 rounded border border-highlight/40 bg-highlight-tint">
                    {hintText[lab.id]}
                  </div>
                )}

                {showBank && (
                  <div className="rounded-md border border-line bg-canvas p-3">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-muted mb-2">
                      Word Bank (click a token to insert into active blank)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[...specs.config.wordBank, ...specs.verify.wordBank]
                        .filter((w, i, arr) => arr.indexOf(w) === i)
                        .map((word) => {
                          const usedCorrectly =
                            isChecked &&
                            allBlanks.some(
                              (b) =>
                                b.expected === word &&
                                checkBlankAnswer(blankValues[b.id] ?? '', b.expected)
                            );
                          return (
                            <button
                              key={word}
                              type="button"
                              onClick={() => handleWordChipClick(lab.id, word, allBlankIds)}
                              className={`px-2 py-1 rounded border font-mono text-[12px] transition-colors ${
                                usedCorrectly
                                  ? 'border-ok/50 bg-ok-tint text-ok opacity-60'
                                  : 'border-line bg-surface text-ink hover:border-accent hover:text-accent'
                              }`}
                            >
                              {word}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                )}

                {renderTerminalBlock(
                  lab.id,
                  specs.config,
                  allBlankIds,
                  isChecked,
                  'IOS-XE Configuration Blanks'
                )}

                {specs.verify.lines.length > 0 &&
                  renderTerminalBlock(
                    lab.id,
                    specs.verify,
                    allBlankIds,
                    isChecked,
                    'Verification Commands'
                  )}
              </div>
            )}

            {/* Optional Collapsed Freeform Scratchpad */}
            <details className="rounded-md border border-line bg-canvas px-3.5 py-2.5">
              <summary className="cursor-pointer text-[12.5px] font-medium text-muted hover:text-ink select-none">
                Optional Freeform CLI Scratchpad
              </summary>
              <div className="mt-3">
                <div className="flex items-center justify-end mb-1.5">
                  {draft && (
                    <button
                      type="button"
                      onClick={() => setDrafts((prev) => ({ ...prev, [lab.id]: '' }))}
                      className="text-[12px] text-muted hover:text-ink"
                    >
                      Clear Scratchpad
                    </button>
                  )}
                </div>
                <textarea
                  rows={5}
                  value={draft}
                  onChange={(e) =>
                    setDrafts((prev) => ({ ...prev, [lab.id]: e.target.value }))
                  }
                  placeholder="R1(config)# ..."
                  spellCheck={false}
                  className="w-full p-3 rounded-md border border-line bg-code font-mono text-[12.5px] leading-[1.6] tabular-nums text-ink placeholder:text-muted focus:outline-none focus:border-accent"
                />
              </div>
            </details>

            <div className="pt-2 border-t border-line">
              <button
                type="button"
                onClick={() =>
                  setRevealedRubric((prev) => ({ ...prev, [lab.id]: !prev[lab.id] }))
                }
                className="h-8 px-3 rounded-md border border-line bg-canvas text-[12.5px] font-medium text-ink hover:border-accent transition-colors"
              >
                {isRubricOpen ? 'Hide Reference Rubric' : 'Reveal Reference Commands & Rubric'}
              </button>

              {isRubricOpen && (
                <div className="mt-4 space-y-4">
                  <CliBlock
                    code={specs.expectedLines.join('\n')}
                    context="Expected IOS-XE Configuration"
                  />

                  <CliBlock
                    code={(lab.evaluation_rubric.verification_commands ?? []).join('\n')}
                    context="Verification Commands"
                  />

                  <div className="border-l-[3px] border-accent pl-4 bg-transparent space-y-2">
                    <div className="text-[12px] font-semibold uppercase tracking-wider text-ink">
                      Grading Criteria
                    </div>
                    <div className="text-[14px] leading-[1.6] text-prose">
                      <InlineMarkdown content={lab.evaluation_rubric.grading_instructions} inline />
                    </div>
                    <div className="text-[13px] text-prose">
                      <span className="font-semibold text-ink">Required syntax: </span>
                      <span className="font-mono text-[12px] text-highlight">
                        {lab.evaluation_rubric.required_syntax_elements.join(', ')}
                      </span>
                    </div>
                    {lab.evaluation_rubric.common_mistakes_to_penalize.length > 0 && (
                      <ul className="list-disc pl-5 text-[13px] text-prose space-y-1">
                        {lab.evaluation_rubric.common_mistakes_to_penalize.map((m, mIdx) => (
                          <li key={mIdx}>
                            <InlineMarkdown content={m} inline />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}
