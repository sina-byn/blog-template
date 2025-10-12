import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

import remarkDirective from 'remark-directive';
import remarkFrontmatter from 'remark-frontmatter';

import { visit } from 'unist-util-visit';

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  // Configure `pageExtensions` to include markdown and MDX files
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  // Optionally, add any other Next.js config below
  output: 'export',
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
  options: {
    remarkPlugins: [
      remarkDirective,
      remarkFrontmatter,
      () => tree => {
        visit(tree, 'yaml', (_node, index, parent) => {
          if (!parent || index == null) return;
          parent.children.splice(index, 1);
        });

        // visit(tree, node => {
        //   if (node.name === 'button') {
        //     console.log(node);
        //   }
        // });

        visit(tree, 'containerDirective', (node, index, parent) => {
          if (!parent || index == null) return;

          const { name = 'note' } = node;
          const { title = name } = node?.attributes ?? {};

          parent.children[index] = {
            ...node,
            type: 'mdxJsxFlowElement',
            name: 'admonition',
            attributes: [
              {
                type: 'mdxJsxAttribute',
                name: 'title',
                value: title,
              },
              {
                type: 'mdxJsxAttribute',
                name: 'name',
                value: name,
              },
            ],
          };
        });
      },
    ],
  },
});

export default withMDX(nextConfig);
