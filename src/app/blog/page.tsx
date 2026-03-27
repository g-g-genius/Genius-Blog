import Link from 'next/link';
import { getAllPosts, getFeaturedPosts, getAllTags, getAllCategories } from '@/lib/posts';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();
  const categories = getAllCategories();

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="border-b border-border/50 px-4 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold uppercase tracking-wider text-secondary">
            博客文章
          </h1>
          <p className="font-mono text-foreground/60">
            {`> 探索 AI 技术、Agent 开发、编程技巧`}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
          {/* Posts Grid */}
          <div className="grid gap-6 md:grid-cols-2">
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
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs text-foreground/50 hover:text-secondary"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 font-mono text-xs text-foreground/40">
                      {post.readingTime}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Categories */}
            <div className="border border-border/50 bg-card/50 p-6 backdrop-blur-md">
              <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-secondary">
                分类
              </h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.name}
                    href={`/categories/${encodeURIComponent(cat.name)}`}
                    className="flex items-center justify-between font-mono text-sm text-foreground/70 transition-colors hover:text-secondary"
                  >
                    <span>{cat.name}</span>
                    <span className="text-foreground/40">({cat.count})</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="border border-border/50 bg-card/50 p-6 backdrop-blur-md">
              <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-secondary">
                标签
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Link
                    key={tag.name}
                    href={`/tags/${encodeURIComponent(tag.name)}`}
                    className="font-mono text-xs text-foreground/60 transition-colors hover:text-secondary"
                  >
                    #{tag.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}