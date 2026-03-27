# Genius Blog

一个 Vaporwave/Outrun 风格的个人博客网站，用于分享 AI 技术、Agent 成品和编程经验。

## 技术栈

- **框架**: Next.js 15 (App Router)
- **样式**: Tailwind CSS v4
- **字体**: Orbitron + Share Tech Mono
- **内容**: MDX (本地文件)
- **动画**: Framer Motion
- **图标**: Lucide React

## 设计特色

- 🌙 深紫黑背景 + 霓虹色彩
- 📺 CRT 扫描线效果
- 🌐 透视网格背景
- ✨ 霓虹发光效果
- 🔲 倾斜按钮 + 玻璃拟态卡片
- ⌨️ 终端风格界面元素

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm run start
```

## 项目结构

```
src/
├── app/                    # Next.js App Router 页面
│   ├── layout.tsx          # 根布局
│   ├── page.tsx            # 首页
│   ├── blog/               # 博客相关页面
│   ├── projects/           # 项目相关页面
│   ├── tags/               # 标签页面
│   ├── categories/         # 分类页面
│   └── about/              # 关于页面
├── components/
│   ├── ui/                 # 基础 UI 组件
│   ├── effects/            # 视觉效果组件
│   ├── layout/             # 布局组件
│   └── blog/               # 博客专用组件
├── lib/                    # 工具函数
└── types/                  # TypeScript 类型定义

content/
├── blog/                   # 博客文章 (MDX)
└── projects/               # 项目介绍 (MDX)
```

## 写文章

在 `content/blog/` 目录下创建 `.mdx` 文件：

```yaml
---
title: "文章标题"
description: "文章描述"
date: "2026-03-27"
category: "AI技术"
tags: ["AI", "入门"]
featured: true
---

## 正文内容

这里是文章正文...
```

## 添加项目

在 `content/projects/` 目录下创建 `.mdx` 文件：

```yaml
---
title: "项目名称"
description: "项目描述"
date: "2026-03-27"
status: "completed"
tech: ["Next.js", "TypeScript"]
github: "https://github.com/..."
demo: "https://..."
featured: true
---

## 项目简介

这里是项目介绍...
```

## 部署

### Vercel (推荐)

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 自动部署完成

### 手动部署

```bash
npm run build
npm run start
```

## 自定义

### 修改颜色

编辑 `src/app/globals.css` 中的 CSS 变量：

```css
@theme {
  --color-background: #090014;
  --color-primary: #FF00FF;
  --color-secondary: #00FFFF;
  --color-accent: #FF9900;
}
```

### 修改社交链接

编辑 `src/components/layout/footer.tsx` 中的 `socialLinks` 数组。

## License

MIT