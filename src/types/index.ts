/* Post Types */

export interface PostFrontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  tags: string[];
  featured?: boolean;
  cover?: string;
  author?: string;
}

export interface Post extends PostFrontmatter {
  slug: string;
  content: string;
  readingTime: string;
}

/* Project Types */

export interface ProjectFrontmatter {
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'in-progress' | 'archived';
  tech: string[];
  github?: string;
  demo?: string;
  cover?: string;
  featured?: boolean;
}

export interface Project extends ProjectFrontmatter {
  slug: string;
  content: string;
}

/* Utility Types */

export interface Category {
  name: string;
  slug: string;
  count: number;
}

export interface Tag {
  name: string;
  slug: string;
  count: number;
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
  children?: TableOfContentsItem[];
}