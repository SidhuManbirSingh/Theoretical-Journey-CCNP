import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { PracticalLab } from '../types/study';
import { CliBlock } from './CliBlock';
import { InlineMarkdown } from './InlineMarkdown';
import { MermaidDiagram } from './MermaidDiagram';

interface PracticalSectionProps {
  labs: PracticalLab[];
  isDark: boolean;
}

export function PracticalSection({ labs, isDark }: PracticalSectionProps) {
  const [drafts, setDrafts] = useLocalStorage<Record<string, string>>('tj-lab-drafts', {});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <section aria-label="Practical CLI Labs" className="space-y-8">
      {labs.map((lab, idx) => {
        const draft = drafts[lab.id] ?? '';
        const isRevealed = Boolean(revealed[lab.id]);

        return (
          <article
            key={lab.id}
            className="rounded-lg border border-line bg-surface p-6 shadow-none space-y-5"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-line">
              <div>
                <div className="font-mono text-[11.5px] text-highlight tabular-nums">
                  Lab {idx + 1} / {lab.id}
                </div>
                <h2 className="text-[19px] font-semibold text-ink tracking-tight mt-0.5">
                  {lab.title}
                </h2>
              </div>
              <span className="font-mono text-[11.5px] px-2 py-0.5 rounded border border-line bg-canvas text-muted">
                {lab.difficulty}
              </span>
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

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor={`draft-${lab.id}`}
                  className="text-[13px] font-semibold uppercase tracking-[0.05em] text-muted"
                >
                  IOS-XE CLI Draft
                </label>
                {draft && (
                  <button
                    type="button"
                    onClick={() => setDrafts((prev) => ({ ...prev, [lab.id]: '' }))}
                    className="text-[12px] text-muted hover:text-ink"
                  >
                    Clear
                  </button>
                )}
              </div>
              <textarea
                id={`draft-${lab.id}`}
                rows={7}
                value={draft}
                onChange={(e) =>
                  setDrafts((prev) => ({ ...prev, [lab.id]: e.target.value }))
                }
                placeholder="R1(config)# ..."
                spellCheck={false}
                className="w-full p-3.5 rounded-md border border-line bg-code font-mono text-[13px] leading-[1.6] tabular-nums text-ink placeholder:text-muted focus:outline-none focus:border-accent"
              />
            </div>

            <div className="pt-2 border-t border-line">
              <button
                type="button"
                onClick={() =>
                  setRevealed((prev) => ({ ...prev, [lab.id]: !prev[lab.id] }))
                }
                className="h-8 px-3 rounded-md border border-line bg-canvas text-[12.5px] font-medium text-ink hover:border-accent transition-colors"
              >
                {isRevealed ? 'Hide Reference Rubric' : 'Reveal Reference Commands & Rubric'}
              </button>

              {isRevealed && (
                <div className="mt-4 space-y-4">
                  <CliBlock
                    code={lab.evaluation_rubric.expected_commands.join('\n')}
                    context="Expected IOS-XE Configuration"
                  />

                  <CliBlock
                    code={lab.evaluation_rubric.verification_commands.join('\n')}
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
