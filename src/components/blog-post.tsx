import { format } from 'date-fns';

import { AIContentLabel } from './ai-content-label';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const defaultPost: BlogPostData = {
  title: 'Designing websites faster with shadcn/ui',
  authorName: 'John Doe',
  image:
    'https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg',
  imageAlt: 'Placeholder',
  pubDate: new Date(),
  description:
    'A step-by-step guide to building a modern, responsive blog using React and Tailwind CSS.',
  authorImage:
    'https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-2.webp',
};

export type BlogPostData = {
  title: string;
  authorName: string;
  image: string;
  imageAlt: string;
  pubDate: Date;
  description: string;
  authorImage?: string;
};

type BlogPostProps = {
  post?: BlogPostData;
  children?: React.ReactNode;
};

export const BlogPost = ({ post = defaultPost, children }: BlogPostProps) => {
  const {
    title,
    authorName,
    image,
    imageAlt,
    pubDate,
    description,
    authorImage,
  } = post;

  return (
    <section className='pt-32 pb-16'>
      <div className='container'>
        <div className='mx-auto flex max-w-5xl flex-col items-center gap-4 text-center'>
          <h1 className='max-w-3xl text-pretty text-5xl font-semibold md:text-6xl'>
            {title}
          </h1>
          <h3 className='text-muted-foreground max-w-3xl text-lg md:text-xl'>
            {description}
          </h3>
          <div className='flex items-center gap-3 text-sm md:text-base'>
            <Avatar className='h-8 w-8 border'>
              {authorImage && <AvatarImage src={authorImage} />}
              <AvatarFallback>{authorName.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>
              <span className='font-semibold'>{authorName}</span>
              <span className='ml-1'>on {format(pubDate, 'MMMM d, yyyy')}</span>
            </span>
          </div>
          <img
            src={image}
            alt={imageAlt}
            className='mb-8 mt-4 aspect-video w-full rounded-lg border object-cover'
          />
        </div>
      </div>
      <div className='container'>
        <div className='prose dark:prose-invert mx-auto max-w-3xl'>
          {children}
          <AIContentLabel />
        </div>
      </div>
    </section>
  );
};
