import { ArrowRight } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import {
  Card,
  CardHeader,
  CardFooter,
  CardContent,
} from '@/components/ui/card';

// * types
import type { Frontmatter } from '@/lib/mdx';
import Link from 'next/link';

type Post = Frontmatter & { pathname: string };

type BlogProps = Partial<{
  tagline: string;
  heading: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  posts: Post[];
}>;

export const Blog = ({
  tagline = 'Latest Updates',
  heading = 'Blog Posts',
  description = 'Discover the latest trends, tips, and best practices in modern web development. From UI components to design systems, stay updated with our expert insights.',
  buttonText = 'View all articles',
  buttonUrl = 'https://shadcnblocks.com',
  posts = [],
}: BlogProps) => {
  return (
    <section className='pb-16'>
      <div className='container mx-auto flex flex-col items-center gap-16 lg:px-16'>
        <div className='text-center'>
          {tagline && (
            <Badge variant='secondary' className='mb-6'>
              {tagline}
            </Badge>
          )}
          <h2 className='mb-3 text-pretty text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6 lg:max-w-3xl lg:text-5xl'>
            {heading}
          </h2>
          <p className='text-muted-foreground mb-8 md:text-base lg:max-w-2xl lg:text-lg'>
            {description}
          </p>
          {buttonText && (
            <Button variant='link' className='w-full sm:w-auto' asChild>
              <Link href={buttonUrl} target='_blank'>
                {buttonText}
                <ArrowRight className='ltr:ml-2 rtl:mr-2 size-4 rtl:-scale-x-100' />
              </Link>
            </Button>
          )}
        </div>
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8'>
          {posts.map(post => {
            const href = `/blog/${post.pathname}`;

            return (
              <Card
                key={post.title}
                className='grid grid-rows-[auto_auto_1fr_auto] overflow-hidden pt-0'
              >
                <div className='aspect-16/9 w-full'>
                  <Link
                    href={href}
                    className='fade-in transition-opacity duration-200 hover:opacity-70'
                  >
                    <img
                      src={post.banner}
                      alt={post.bannerAlt ?? post.title}
                      className='h-full w-full object-cover object-center'
                    />
                  </Link>
                </div>
                <CardHeader>
                  <h3 className='text-lg font-semibold hover:underline md:text-xl'>
                    <Link href={href} target='_blank'>
                      {post.title}
                    </Link>
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className='text-muted-foreground'>{post.description}</p>
                </CardContent>
                <CardFooter>
                  <Link
                    href={href}
                    className='text-foreground flex items-center hover:underline'
                  >
                    Read more
                    <ArrowRight className='ltr:ml-2 rtl:mr-2 size-4 rtl:-scale-x-100' />
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
