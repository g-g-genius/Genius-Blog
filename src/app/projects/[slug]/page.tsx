import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getProjectBySlug, getProjectSlugs } from '@/lib/posts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useMDXComponents } from '@/components/blog/mdx-components';
import { ArrowLeft, ExternalLink } from 'lucide-react';

// GitHub icon
const GitHubIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: '项目未找到' };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const statusLabels: Record<string, string> = {
    completed: '已完成',
    'in-progress': '进行中',
    archived: '已归档',
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <header className="border-b border-border/50 px-4 py-12">
        <div className="mx-auto max-w-4xl">
          {/* Back button */}
          <Link
            href="/projects"
            className="mb-6 inline-flex items-center gap-2 font-mono text-sm text-foreground/60 transition-colors hover:text-secondary"
          >
            <ArrowLeft className="h-4 w-4" />
            返回项目列表
          </Link>

          {/* Meta info */}
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge variant="cyan">{statusLabels[project.status]}</Badge>
            <span className="font-mono text-xs text-foreground/40">
              {new Date(project.date).toLocaleDateString('zh-CN')}
            </span>
          </div>

          {/* Title */}
          <h1 className="mb-4 font-heading text-3xl font-bold uppercase tracking-wider text-secondary sm:text-4xl">
            {project.title}
          </h1>

          {/* Description */}
          <p className="font-mono text-foreground/60">{project.description}</p>

          {/* Tech stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-none border border-border px-2 py-1 font-mono text-xs text-foreground/60"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-6 flex gap-4">
            {project.github && (
              <Button variant="outline" asChild>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </Button>
            )}
            {project.demo && (
              <Button variant="primary" asChild>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="skew-x-12 flex items-center gap-2">
                    <ExternalLink className="h-4 w-4" />
                    在线演示
                  </span>
                </a>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-4xl px-4 py-12">
        <article className="prose prose-invert max-w-none">
          <MDXRemote source={project.content} components={useMDXComponents()} />
        </article>
      </div>
    </div>
  );
}