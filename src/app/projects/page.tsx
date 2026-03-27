import Link from 'next/link';
import { getAllProjects, getFeaturedProjects } from '@/lib/posts';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

// GitHub icon
const GitHubIcon = ({ size }: { size: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function ProjectsPage() {
  const projects = getAllProjects();

  const statusColors: Record<string, string> = {
    completed: 'text-secondary',
    'in-progress': 'text-accent',
    archived: 'text-foreground/40',
  };

  const statusLabels: Record<string, string> = {
    completed: '已完成',
    'in-progress': '进行中',
    archived: '已归档',
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="border-b border-border/50 px-4 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold uppercase tracking-wider text-secondary">
            项目展示
          </h1>
          <p className="font-mono text-foreground/60">
            {`> 我的开源项目和实验性作品`}
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.slug} variant="default" className="flex flex-col">
              <CardHeader>
                <div className="mb-3 flex items-center justify-between">
                  <Badge variant="cyan">{statusLabels[project.status]}</Badge>
                  <div className="flex gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/50 transition-colors hover:text-secondary"
                      >
                        <GitHubIcon size={18} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/50 transition-colors hover:text-secondary"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <CardTitle className="text-lg">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>{project.description}</CardDescription>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-foreground/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
              <div className="border-t border-border/30 p-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="font-mono text-sm text-secondary transition-colors hover:text-secondary/80"
                >
                  查看详情 →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}