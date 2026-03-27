import type { MDXComponents } from 'mdx/types';

/**
 * Custom MDX Components
 * 用于自定义 MDX 渲染样式
 */
export function useMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    // Headings
    h1: ({ children }) => (
      <h1 className="mb-8 mt-12 font-heading text-3xl font-bold uppercase tracking-wider text-secondary first:mt-0">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mb-6 mt-10 font-heading text-2xl font-bold uppercase tracking-wider text-secondary">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-4 mt-8 font-heading text-xl font-semibold uppercase tracking-wider text-secondary/80">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mb-3 mt-6 font-heading text-lg font-semibold uppercase tracking-wider text-foreground">
        {children}
      </h4>
    ),

    // Paragraphs
    p: ({ children }) => (
      <p className="mb-4 font-mono text-base leading-relaxed text-foreground/80">
        {children}
      </p>
    ),

    // Links
    a: ({ href, children }) => (
      <a
        href={href}
        className="text-secondary underline decoration-secondary/30 underline-offset-2 transition-all hover:text-secondary hover:decoration-secondary hover:shadow-[0_0_10px_rgba(0,255,255,0.3)]"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),

    // Lists
    ul: ({ children }) => (
      <ul className="mb-4 ml-6 list-none space-y-2 font-mono text-foreground/80">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="mb-4 ml-6 list-decimal space-y-2 font-mono text-foreground/80">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="relative before:absolute before:-left-4 before:text-primary before:content-['>']">
        {children}
      </li>
    ),

    // Code blocks
    pre: ({ children }) => (
      <pre className="mb-6 overflow-x-auto border border-border bg-black/60 p-4 font-mono text-sm text-foreground/90">
        {children}
      </pre>
    ),
    code: ({ className, children }) => {
      const isInline = !className;
      if (isInline) {
        return (
          <code className="border border-primary/30 bg-primary/10 px-1.5 py-0.5 font-mono text-sm text-primary">
            {children}
          </code>
        );
      }
      return <code className={className}>{children}</code>;
    },

    // Blockquote
    blockquote: ({ children }) => (
      <blockquote className="mb-6 border-l-2 border-primary pl-4 font-mono italic text-foreground/70 before:mr-2 before:text-primary before:content-['>']">
        {children}
      </blockquote>
    ),

    // Horizontal rule
    hr: () => (
      <hr className="my-8 border-0 border-t border-border/50" />
    ),

    // Tables
    table: ({ children }) => (
      <div className="mb-6 overflow-x-auto">
        <table className="w-full border-collapse border border-border font-mono text-sm">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-secondary/10 text-secondary">{children}</thead>
    ),
    tbody: ({ children }) => (
      <tbody className="divide-y divide-border">{children}</tbody>
    ),
    tr: ({ children }) => (
      <tr className="border-b border-border">{children}</tr>
    ),
    th: ({ children }) => (
      <th className="border border-border px-4 py-2 text-left font-semibold">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border border-border px-4 py-2 text-foreground/80">
        {children}
      </td>
    ),

    // Images
    img: ({ src, alt }) => (
      <img
        src={src}
        alt={alt}
        className="mb-6 border border-border"
      />
    ),

    // Strong and emphasis
    strong: ({ children }) => (
      <strong className="font-bold text-foreground">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-foreground/90">{children}</em>
    ),

    // Merge with any passed components
    ...components,
  };
}