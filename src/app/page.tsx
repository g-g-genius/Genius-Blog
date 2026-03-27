import Link from 'next/link';
import { ArrowRight, Zap, Code2, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { TerminalWindow } from '@/components/ui/terminal-window';

const features = [
  {
    icon: Brain,
    title: 'AI 技术',
    description: '探索人工智能的前沿技术与趋势',
  },
  {
    icon: Code2,
    title: 'Agent 成品',
    description: '分享实战项目与开发经验',
  },
  {
    icon: Zap,
    title: '技术笔记',
    description: '编程技巧与最佳实践',
  },
];

const recentPosts = [
  {
    slug: 'getting-started-with-ai',
    title: 'AI 入门指南',
    description: '从零开始学习人工智能的基础知识',
    date: '2026-03-27',
    category: 'AI技术',
    tags: ['AI', '入门'],
  },
  {
    slug: 'building-your-first-agent',
    title: '构建你的第一个 Agent',
    description: '使用现代框架快速构建 AI Agent',
    date: '2026-03-26',
    category: 'Agent',
    tags: ['Agent', '实战'],
  },
  {
    slug: 'prompt-engineering-tips',
    title: 'Prompt Engineering 技巧',
    description: '提升 AI 交互效率的实用技巧',
    date: '2026-03-25',
    category: 'AI技术',
    tags: ['Prompt', '技巧'],
  },
];

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 py-20">
        <div className="mx-auto max-w-5xl text-center">
          {/* Pre-title */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-none border border-secondary/50 bg-secondary/10 px-4 py-2">
            <Zap className="h-4 w-4 text-secondary" />
            <span className="font-mono text-sm uppercase tracking-wider text-secondary">
              探索 AI 世界的无限可能
            </span>
          </div>

          {/* Main Title */}
          <h1 className="mb-6 font-heading text-5xl font-bold uppercase tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="block text-foreground">Genius</span>
            <span className="block bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
              Blog
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mb-10 max-w-2xl font-mono text-lg text-foreground/70 sm:text-xl">
            {`> 分享 AI 技术、Agent 成品、编程经验的个人博客`}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="primary" size="lg" asChild>
              <Link href="/blog">
                <span className="skew-x-12">浏览文章</span>
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/projects">
                <span>查看项目</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 border-t border-border/50 bg-background/50 px-4 py-20 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wider text-secondary">
              博客内容
            </h2>
            <p className="mt-4 font-mono text-foreground/60">
              {`> 专注于分享高质量的技术内容`}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} variant="default">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 rotate-45 items-center justify-center border border-secondary/50 bg-secondary/10 transition-transform hover:rotate-90">
                    <feature.icon className="h-6 w-6 -rotate-45 text-secondary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts Section */}
      <section className="relative z-10 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="font-heading text-3xl font-bold uppercase tracking-wider text-secondary">
                最新文章
              </h2>
              <p className="mt-4 font-mono text-foreground/60">
                {`> 最近发布的技术文章`}
              </p>
            </div>
            <Button variant="ghost" asChild>
              <Link href="/blog" className="gap-2">
                查看全部
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="h-full cursor-pointer">
                  <CardHeader>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="font-mono text-xs text-primary">
                        {post.category}
                      </span>
                      <span className="font-mono text-xs text-foreground/40">
                        {post.date}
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
                          className="font-mono text-xs text-foreground/50"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Terminal Demo Section */}
      <section className="relative z-10 border-t border-border/50 bg-background/50 px-4 py-20 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl">
          <TerminalWindow title="hello-world.sh">
            <pre className="text-secondary">
              {`#!/bin/bash

echo "Welcome to Genius Blog!"
echo "========================"
echo ""
echo "> 探索 AI 的无限可能"
echo "> 分享技术心得与经验"
echo "> 构建 Agent 实战项目"
echo ""
echo "Ready to explore? [Y/n]"`}
            </pre>
          </TerminalWindow>
        </div>
      </section>
    </div>
  );
}