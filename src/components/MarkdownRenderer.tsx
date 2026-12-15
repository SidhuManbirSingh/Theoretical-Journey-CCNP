import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { resolveExhibitImage } from '../data/loader';
import { CliBlock } from './CliBlock';
import { MermaidDiagram } from './MermaidDiagram';

interface MarkdownRendererProps {
  content: string;
  isDark: boolean;
  onAnchorClick?: (href: string) => void;
}

const CONTEXT_MAP: Record<string, string> = {
  ios: 'IOS-XE CLI',
  cisco: 'IOS-XE CLI',
  cli: 'IOS-XE CLI',
  bash: 'Shell',
  sh: 'Shell',
  python: 'Python',
  json: 'JSON',
  xml: 'XML / NETCONF',
  yaml: 'YAML / Ansible',
  yang: 'YANG Model',
  http: 'HTTP / REST',
  text: 'Output',
};

export function MarkdownRenderer({ content, isDark, onAnchorClick }: MarkdownRendererProps) {
  return (
    <div className="editorial-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          pre({ children }) {
            return <>{children}</>;
          },
          code({ className, children, ...props }) {
            const match = /language-([\w-]+)/.exec(className || '');
            const raw = String(children).replace(/\n$/, '');
            const isBlock = Boolean(match) || raw.includes('\n');

            if (!isBlock) {
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            }

            const lang = (match?.[1] || '').toLowerCase();
            if (lang === 'mermaid') {
              return <MermaidDiagram chart={raw} isDark={isDark} caption="Topology / Flow" />;
            }

            return (
              <CliBlock
                code={raw}
                context={CONTEXT_MAP[lang] ?? (lang ? lang.toUpperCase() : 'IOS-XE CLI')}
              />
            );
          },
          table({ children }) {
            return (
              <div className="my-5 overflow-x-auto">
                <table>{children}</table>
              </div>
            );
          },
          img({ src, alt }) {
            const resolved = resolveExhibitImage(src ?? null) ?? src;
            if (!resolved) return null;
            return (
              <figure className="my-4 rounded-md border border-line bg-canvas p-3">
                <img src={resolved} alt={alt ?? 'Exhibit'} className="max-w-full h-auto mx-auto" />
              </figure>
            );
          },
          a({ href, children, ...props }) {
            const isHash = Boolean(href && href.startsWith('#'));
            if (isHash && onAnchorClick && href) {
              return (
                <a
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onAnchorClick(href);
                  }}
                  className="text-accent hover:underline"
                  {...props}
                >
                  {children}
                </a>
              );
            }
            return (
              <a
                href={href}
                target={isHash ? undefined : '_blank'}
                rel={isHash ? undefined : 'noreferrer'}
                className="text-accent hover:underline"
                {...props}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
