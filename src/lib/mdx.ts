import { notFound } from 'next/navigation';

import fs from 'node:fs';
import path from 'node:path';

import * as z from 'zod';

import { globSync as fg } from 'fast-glob';

import yaml from 'js-yaml';

import { remark } from 'remark';
import { visit } from 'unist-util-visit';

import { DefaultMap } from '@/lib/default-map';

import remarkFrontmatter from 'remark-frontmatter';

const BASE_PATH = path.resolve(process.cwd(), './src/content');

type YAML = {
  type: 'yaml';
  value: string;
};

type Heading = {
  type: 'heading';
  depth: 1 | 2 | 3 | 4 | 5 | 6;
  children: { value?: string }[];
};

export type Frontmatter = z.infer<typeof FrontmatterSchema>;

export type TableOfContents = {
  level: Heading['depth'];
  title: string;
}[];

export type MDXTableOfContents = TableOfContents;

type MDXContent = {
  content: string;
  tableOfContents: TableOfContents;
  frontmatter: Frontmatter;
};

const FrontmatterSchema = z.object({
  title: z.string().min(1, 'title is required'),
  description: z.string().min(1, 'description is required'),
  author: z.string().min(1, 'author is required'),
  publishedAt: z.date('publishedAt must be a date'),
  banner: z.union(
    [
      z.url(),
      z
        .string()
        .min(1)
        .regex(/(?:\/.)+/),
    ],
    {
      error: ({ input }) =>
        input == null || input === ''
          ? 'banner is required'
          : 'invalid banner url',
    }
  ),
  bannerAlt: z.string().min(1, 'bannerAlt is required'),
});

export const MDXMap = new DefaultMap<string, MDXContent>((pathname: string) => {
  const filePath = path.resolve(BASE_PATH, `${pathname}.mdx`);
  if (!fs.existsSync(filePath)) return notFound();

  const content = fs.readFileSync(filePath, 'utf-8');
  const tableOfContents: TableOfContents = [];
  let frontmatter = {} as Frontmatter;

  remark()
    .use(remarkFrontmatter)
    .use(() => tree => {
      visit(tree, 'yaml', (node: YAML) => {
        const rawFrontmatter = yaml.load(node.value);
        const { data, error } = FrontmatterSchema.safeParse(rawFrontmatter);

        if (error) throw new Error(z.prettifyError(error));
        frontmatter = data;
      });
    })
    .use(() => tree => {
      visit(tree, 'heading', (node: Heading) => {
        const { depth: level, children } = node;
        if (level === 1 || level > 3) return;

        const title = children
          .flatMap(child =>
            'value' in child && typeof child.value === 'string'
              ? child.value
              : ''
          )
          .join('');

        tableOfContents.push({
          level,
          title,
        });
      });
    })
    .processSync(content);

  return {
    content,
    frontmatter,
    tableOfContents,
  };
});

export const generateStaticBlogPosts = () => {
  return fg('**/*.mdx', {
    onlyFiles: true,
    cwd: BASE_PATH,
  }).map(mdxPath => ({
    slug: mdxPath.slice(0, -4).split('/').filter(Boolean),
  }));
};

export const generateBlogPostsDB = (maxResults?: number) => {
  const staticPosts = generateStaticBlogPosts();

  return staticPosts
    .map(post => {
      const pathname = post.slug.join('/');
      const { frontmatter } = MDXMap.get(pathname);
      return { ...frontmatter, pathname };
    })
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
    .slice(0, maxResults != null ? maxResults : staticPosts.length);
};
