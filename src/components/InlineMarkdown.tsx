import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

interface InlineMarkdownProps {
  content: string;
  inline?: boolean;
  className?: string;
}

export function InlineMarkdown({ content, inline = false, className = '' }: InlineMarkdownProps) {
  return (
    <span className={`inline-md ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          p({ children }) {
            if (inline) return <>{children}</>;
            return <p className="mb-2.5 last:mb-0">{children}</p>;
          },
          strong({ children }) {
            return <strong className="font-semibold text-ink">{children}</strong>;
          },
          code({ children }) {
            return <code>{children}</code>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </span>
  );
}
