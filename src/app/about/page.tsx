import { TerminalWindow } from '@/components/ui/terminal-window';
import { Badge } from '@/components/ui/badge';
import { Code2, Brain, Zap, Coffee } from 'lucide-react';

const skills = [
  { category: 'AI/ML', items: ['PyTorch', 'TensorFlow', 'LangChain', 'OpenAI API'] },
  { category: '前端开发', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { category: '后端开发', items: ['Python', 'Node.js', 'FastAPI', 'PostgreSQL'] },
  { category: 'DevOps', items: ['Docker', 'Kubernetes', 'GitHub Actions', 'Vercel'] },
];

const timeline = [
  { year: '2024', event: '开始深入研究 AI Agent 开发' },
  { year: '2023', event: '系统学习大语言模型和 Prompt Engineering' },
  { year: '2022', event: '转型 AI 领域，开始机器学习之旅' },
  { year: '2020', event: '成为全栈开发者，掌握前后端技术' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="border-b border-border/50 px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold uppercase tracking-wider text-secondary">
            关于我
          </h1>
          <p className="font-mono text-foreground/60">
            {`> 一个热爱 AI 和编程的开发者`}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12">
        {/* Introduction */}
        <section className="mb-16">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-6 font-heading text-2xl font-bold uppercase tracking-wider text-secondary">
                你好，我是 Genius
              </h2>
              <div className="space-y-4 font-mono text-foreground/70">
                <p>
                  我是一名热衷于 AI 技术和编程的开发者。这个博客是我的个人空间，用于分享我在
                  AI 领域的学习心得和实践经验。
                </p>
                <p>
                  我相信 AI 技术正在改变世界，而 Agent 是下一个重要的方向。我希望能通过这个博客，与更多人分享我的见解和经验。
                </p>
              </div>
            </div>
            <TerminalWindow title="whoami.sh">
              <div className="space-y-2">
                <p className="text-secondary">{'>'} whoami</p>
                <p className="text-foreground/80">Genius - AI Developer</p>
                <p className="text-secondary">{'>'} cat interests.txt</p>
                <p className="text-foreground/80">AI, Agents, Programming</p>
                <p className="text-secondary">{'>'} echo $STATUS</p>
                <p className="text-accent">Always learning...</p>
              </div>
            </TerminalWindow>
          </div>
        </section>

        {/* Skills */}
        <section className="mb-16">
          <h2 className="mb-8 font-heading text-2xl font-bold uppercase tracking-wider text-secondary">
            技术栈
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {skills.map((skill) => (
              <div
                key={skill.category}
                className="border border-border/50 bg-card/50 p-6 backdrop-blur-md"
              >
                <h3 className="mb-4 font-heading text-lg font-semibold text-secondary">
                  {skill.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <Badge key={item} variant="cyan">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-16">
          <h2 className="mb-8 font-heading text-2xl font-bold uppercase tracking-wider text-secondary">
            里程碑
          </h2>
          <div className="space-y-4">
            {timeline.map((item, index) => (
              <div
                key={item.year}
                className="flex items-start gap-4 border-l-2 border-primary pl-4"
              >
                <span className="font-heading font-bold text-accent">{item.year}</span>
                <span className="font-mono text-foreground/70">{item.event}</span>
              </div>
            ))}
          </div>
        </section>

        {/* What I do */}
        <section>
          <h2 className="mb-8 font-heading text-2xl font-bold uppercase tracking-wider text-secondary">
            我在做什么
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-border/50 bg-card/50 p-6 backdrop-blur-md">
              <Brain className="mb-4 h-8 w-8 text-secondary" />
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                AI 研究
              </h3>
              <p className="font-mono text-sm text-foreground/60">
                研究大语言模型、Prompt Engineering 和 AI Agent 技术
              </p>
            </div>
            <div className="border border-border/50 bg-card/50 p-6 backdrop-blur-md">
              <Code2 className="mb-4 h-8 w-8 text-secondary" />
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                项目开发
              </h3>
              <p className="font-mono text-sm text-foreground/60">
                开发实用的 AI 应用和工具，解决实际问题
              </p>
            </div>
            <div className="border border-border/50 bg-card/50 p-6 backdrop-blur-md">
              <Zap className="mb-4 h-8 w-8 text-secondary" />
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                技术分享
              </h3>
              <p className="font-mono text-sm text-foreground/60">
                通过博客分享学习心得和实践经验
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}