import {
  generateBlogPostsDB,
  generateStaticBlogPosts,
  MDXMap,
} from '@/lib/mdx';

import { BlogPost, BlogPostData } from '@/components/blog-post';
import { TableOfContents } from '@/components/table-of-contents';

type BlogPostPageProps = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const pathname = slug.join('/');
  const { metadata = {} } = await import(`@/content/${pathname}.mdx`);
  const { title = '', description = '' } = MDXMap.get(pathname).frontmatter;

  return { title, description, ...metadata };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const pathname = slug.join('/');

  const { default: Post } = await import(`@/content/${pathname}.mdx`);
  const { frontmatter } = MDXMap.get(pathname);

  const post: BlogPostData = {
    title: frontmatter.title,
    authorName: frontmatter.author,
    description: frontmatter.description,
    pubDate: frontmatter.publishedAt,
    image: frontmatter.banner,
    imageAlt: frontmatter.bannerAlt ?? frontmatter.title,
  };

  return (
    <div>
      <BlogPost post={post}>
        <TableOfContents pathname={pathname} />
        <Post />
      </BlogPost>
    </div>
  );
}

export function generateStaticParams() {
  generateBlogPostsDB();
  return generateStaticBlogPosts();
}

export const dynamicParams = false;
