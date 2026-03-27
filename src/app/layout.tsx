import type { Metadata, Viewport } from 'next';
import { Orbitron, Share_Tech_Mono } from 'next/font/google';
import { Scanlines } from '@/components/effects/scanlines';
import { FloatingSun } from '@/components/effects/floating-sun';
import { PerspectiveGrid } from '@/components/effects/perspective-grid';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import './globals.css';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-orbitron',
  display: 'swap',
});

const shareTechMono = Share_Tech_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-share-tech-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Genius Blog - AI & Agent 技术分享',
    template: '%s | Genius Blog',
  },
  description: '分享 AI 技术、Agent 成品、编程经验的个人博客',
  keywords: ['AI', 'Agent', '人工智能', '编程', '技术博客'],
  authors: [{ name: 'Genius' }],
  creator: 'Genius',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: 'Genius Blog',
  },
};

export const viewport: Viewport = {
  themeColor: '#090014',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${orbitron.variable} ${shareTechMono.variable}`}
    >
      <body className="min-h-screen bg-background font-mono text-foreground antialiased">
        {/* Visual Effects */}
        <PerspectiveGrid />
        <FloatingSun />
        <Scanlines />

        {/* Layout */}
        <div className="relative z-10 flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}