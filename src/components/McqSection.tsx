import { useState } from 'react';
import { resolveExhibitImage } from '../data/loader';
import type { McqItem } from '../types/study';
import { CliBlock } from './CliBlock';
import { InlineMarkdown } from './InlineMarkdown';

interface McqSectionProps {
  subsectionId: string;
  mcqs: McqItem[];
}

interface McqAnswerState {
  selected: string[];
  locked: boolean;
}

const SOURCE_LABELS: Record<string, string> = {
  encor_v8_quiz: 'Module Quiz',
  encor_v8_dikta: 'DIKTA',
  encor_v1_2_generated: 'ENCOR v1.2',
  bonus_enarsi_generated: 'ENARSI Bonus',
};

function conciseExplanation(text: string): string {
  const sentences = text.match(/[^.!?]+[.!?]+/g);
  if (!sentences || sentences.length <= 2) return text;
  return sentences.slice(0, 2).join(' ').trim();
}

export function McqSection({ subsectionId, mcqs }: McqSectionProps) {
  const [answers, setAnswers] = useState<Record<string, McqAnswerState>>({});

  const stats = mcqs.reduce(
    (acc, q) => {
      const st = answers[q.id];
      if (st?.locked) {
        acc.answered += 1;
        const isCorrect =
          st.selected.length === q.correct_options.length &&
          q.correct_options.every((opt) => st.selected.includes(opt));
        if (isCorrect) acc.correct += 1;
      }
      return acc;
    },
    { answered: 0, correct: 0 }
  );

  const handleSingleClick = (q: McqItem, key: string) => {
    if (answers[q.id]?.locked) return;
    setAnswers((prev) => ({
      ...prev,
      [q.id]: { selected: [key], locked: true },
    }));
  };

  const handleMultiToggle = (q: McqItem, key: string) => {
    const cur = answers[q.id];
    if (cur?.locked) return;
    const prevSel = cur?.selected ?? [];
    const nextSel = prevSel.includes(key)
      ? prevSel.filter((k) => k !== key)
      : [...prevSel, key];
    setAnswers((prev) => ({
      ...prev,
      [q.id]: { selected: nextSel, locked: false },
    }));
  };

  const handleMultiSubmit = (q: McqItem) => {
    const cur = answers[q.id];
    if (!cur || cur.selected.length === 0 || cur.locked) return;
    setAnswers((prev) => ({
      ...prev,
      [q.id]: { ...cur, locked: true },
    }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <section aria-label={`MCQs for ${subsectionId}`} className="space-y-5">
      {/* Minimal Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-line">
        <div className="text-[13px] text-muted">
          <span className="font-mono tabular-nums text-ink font-medium">{mcqs.length}</span>{' '}
          questions
          {stats.answered > 0 && (
            <span className="ml-3 font-mono tabular-nums">
              Score: <span className="text-ink">{stats.correct}/{stats.answered}</span>
            </span>
          )}
        </div>
        {stats.answered > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="text-[12px] font-medium text-muted hover:text-ink px-2.5 py-1 rounded border border-line bg-surface"
          >
            Reset Quiz
          </button>
        )}
      </div>

      {mcqs.map((q, idx) => {
        const st = answers[q.id] ?? { selected: [], locked: false };
        const imgUrl = resolveExhibitImage(q.exhibit_image);
        const optionKeys = Object.keys(q.options);
        const isCorrectAnswer =
          st.locked &&
          st.selected.length === q.correct_options.length &&
          q.correct_options.every((opt) => st.selected.includes(opt));

        return (
          <article
            key={q.id}
            className="rounded-lg border border-line bg-surface p-6 shadow-none"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono text-[11.5px] text-muted tabular-nums">
                Q{idx + 1} / {q.id}
              </span>
              <span className="font-mono text-[11px] text-muted">
                {SOURCE_LABELS[q.source] ?? q.source}
                {q.multi_select ? ` · Select ${q.correct_options.length}` : ''}
              </span>
            </div>

            <div className="text-[15.5px] leading-[1.65] font-medium text-ink mb-4">
              <InlineMarkdown content={q.question} />
            </div>

            {imgUrl && (
              <div className="my-4 rounded-md border border-line bg-canvas p-3">
                <img
                  src={imgUrl}
                  alt={`Exhibit for ${q.id}`}
                  className="max-w-full h-auto mx-auto"
                />
              </div>
            )}

            {q.code_block && <CliBlock code={q.code_block} context="Exhibit Output" />}

            <div className="space-y-2 mt-4">
              {optionKeys.map((key) => {
                const isSelected = st.selected.includes(key);
                const isRight = q.correct_options.includes(key);

                let rowClass =
                  'border-line bg-canvas text-prose hover:border-accent hover:text-ink';
                if (st.locked) {
                  if (isRight) {
                    rowClass = 'border-ok bg-ok-tint text-ink';
                  } else if (isSelected && !isRight) {
                    rowClass = 'border-bad bg-bad-tint text-ink';
                  } else {
                    rowClass = 'border-line bg-canvas text-muted';
                  }
                } else if (isSelected) {
                  rowClass = 'border-accent bg-accent-tint text-ink';
                }

                return (
                  <button
                    key={key}
                    type="button"
                    disabled={st.locked}
                    onClick={() =>
                      q.multi_select
                        ? handleMultiToggle(q, key)
                        : handleSingleClick(q, key)
                    }
                    className={`w-full text-left px-3.5 py-2.5 rounded-md border transition-colors flex items-start gap-3 ${rowClass}`}
                  >
                    <span className="font-mono text-[12px] font-medium mt-0.5 shrink-0 tabular-nums">
                      {key}.
                    </span>
                    <span className="text-[14.5px] leading-[1.55] flex-1 whitespace-pre-wrap">
                      <InlineMarkdown content={q.options[key]} inline />
                    </span>
                    {st.locked && isRight && (
                      <span className="font-mono text-[11px] text-ok shrink-0 mt-0.5">
                        Correct
                      </span>
                    )}
                    {st.locked && isSelected && !isRight && (
                      <span className="font-mono text-[11px] text-bad shrink-0 mt-0.5">
                        Wrong
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {q.multi_select && !st.locked && (
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  disabled={st.selected.length === 0}
                  onClick={() => handleMultiSubmit(q)}
                  className="h-8 px-3.5 rounded-md border border-accent bg-accent-tint text-accent text-[12.5px] font-medium disabled:opacity-40 transition-opacity"
                >
                  Check Answer
                </button>
              </div>
            )}

            {st.locked && (
              <div className="mt-5 pt-4 border-t border-line space-y-3">
                <div className="border-l-[3px] border-accent pl-4 bg-transparent">
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-ink mb-1">
                    {isCorrectAnswer ? 'Correct' : 'Protocol Rule'}
                  </div>
                  <div className="text-[14px] leading-[1.6] text-prose">
                    <InlineMarkdown content={conciseExplanation(q.why_correct)} inline />
                  </div>
                </div>

                {Object.keys(q.why_others_fail).length > 0 && (
                  <details className="text-[13px] text-muted">
                    <summary className="cursor-pointer hover:text-ink font-medium select-none">
                      Distractor breakdown
                    </summary>
                    <ul className="mt-2 space-y-1.5 pl-1">
                      {Object.entries(q.why_others_fail).map(([optKey, reason]) => (
                        <li key={optKey} className="leading-[1.55] text-prose">
                          <span className="font-mono text-[12px] text-highlight mr-1.5">
                            {optKey}:
                          </span>
                          <InlineMarkdown content={reason} inline />
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
