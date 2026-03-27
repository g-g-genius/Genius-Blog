import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostsByTag, getAllTags } from '@/lib/posts';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tag as TagIcon } from 'lucide-react';

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({ tag: encodeURIComponent(tag.name) }));
}

export async function generateMetadata({ params }: PageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);

  return {
    title: `标签: ${decodedTag}`,
    description: `包含 ${decodedTag} 标签的所有文章`,
  };
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const posts = getPostsByTag(decodedTag);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="border-b border-border/50 px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 text-foreground/60">
            <TagIcon className="h-4 w-4" />
            <span className="font-mono text-sm">标签</span>
          </div>
          <h1 className="mt-2 font-heading text-3xl font-bold uppercase tracking-wider text-secondary">
            #{decodedTag}
          </h1>
          <p className="mt-2 font-mono text-foreground/60">
            共 {posts.length} 篇文章
          </p>
        </div>
      </section>

      {/* Posts */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="h-full cursor-pointer">
                <CardHeader>
                  <div className="mb-3 flex items-center gap-2">
                    <Badge variant="magenta">{post.category}</Badge>
                    <span className="font-mono text-xs text-foreground/40">
                      {new Date(post.date).toLocaleDateString('zh-CN')}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{post.description}</CardDescription>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((t) => (
                      <span
                        key={t}
                        className={`font-mono text-xs ${
                          t === decodedTag ? 'text-secondary' : 'text-foreground/50'
                        }`}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}