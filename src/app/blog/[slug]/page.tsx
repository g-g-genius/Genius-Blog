import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getPostBySlug, getPostSlugs, extractTableOfContents } from '@/lib/posts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useMDXComponents } from '@/components/blog/mdx-components';
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: '文章未找到' };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const toc = extractTableOfContents(post.content);

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <header className="border-b border-border/50 px-4 py-12">
        <div className="mx-auto max-w-4xl">
          {/* Back button */}
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 font-mono text-sm text-foreground/60 transition-colors hover:text-secondary"
          >
            <ArrowLeft className="h-4 w-4" />
            返回文章列表
          </Link>

          {/* Meta info */}
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge variant="magenta">{post.category}</Badge>
            <span className="flex items-center gap-1 font-mono text-xs text-foreground/40">
              <Calendar className="h-3 w-3" />
              {new Date(post.date).toLocaleDateString('zh-CN')}
            </span>
            <span className="flex items-center gap-1 font-mono text-xs text-foreground/40">
              <Clock className="h-3 w-3" />
              {post.readingTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="mb-4 font-heading text-3xl font-bold uppercase tracking-wider text-secondary sm:text-4xl">
            {post.title}
          </h1>

          {/* Description */}
          <p className="font-mono text-foreground/60">{post.description}</p>

          {/* Tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className="flex items-center gap-1 font-mono text-xs text-foreground/50 transition-colors hover:text-secondary"
              >
                <Tag className="h-3 w-3" />
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
          {/* Main content */}
          <article className="prose prose-invert max-w-none">
            <MDXRemote source={post.content} components={useMDXComponents()} />
          </article>

          {/* Table of Contents */}
          {toc.length > 0 && (
            <aside className="hidden lg:block">
              <div className="sticky top-24 border border-border/50 bg-card/50 p-6 backdrop-blur-md">
                <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-secondary">
                  目录
                </h3>
                <nav className="space-y-2">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block font-mono text-sm text-foreground/60 transition-colors hover:text-secondary"
                      style={{ paddingLeft: `${(item.level - 1) * 12}px` }}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 px-4 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-6 font-mono text-sm text-foreground/60">
            感谢阅读！如果觉得有帮助，欢迎分享给更多人。
          </p>
          <Button variant="outline" asChild>
            <Link href="/blog">
              <span>查看更多文章</span>
            </Link>
          </Button>
        </div>
      </footer>
    </div>
  );
}