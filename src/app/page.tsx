import { headers } from 'next/headers';
import { userAgent } from 'next/server';

import { GodRays } from '@paper-design/shaders-react';

import { Blog } from '@/components/blog';
import { HeroSection } from '@/components/hero-section';
import { generateBlogPostsDB } from '@/lib/mdx';

export const dynamic = 'force-static';

export default async function HomePage() {
  const { isBot } = userAgent({ headers: await headers() });

  const latestPosts = generateBlogPostsDB(6);

  return (
    <div>
      <div className='stack bg text-foreground-static'>
        {!isBot && (
          <div className='stack h-fit isolate -z-10 w-full mx-auto overflow-hidden'>
            <div className='opacity-80 dark:opacity-60'>
              <GodRays
                width='100%'
                height={720}
                colors={['#a600ff6e', '#6200fff0', '#ffffff', '#33fff5']}
                colorBack='#000000'
                colorBloom='#0000ff'
                bloom={0.4}
                intensity={0.8}
                density={0.3}
                spotty={0.3}
                midSize={0.2}
                midIntensity={0.4}
                speed={0.75}
                offsetY={-0.55}
              />
            </div>
            <div className='bg-black/70 dark:bg-black/30 backdrop-blur-xl size-full z-10' />
            <div className='bg-gradient-to-b from-transparent via-background/60 to-background h-40 dark:h-28 light:backdrop-blur-2xl self-end w-full z-20' />
          </div>
        )}

        <HeroSection />
      </div>

      <Blog posts={latestPosts} />
    </div>
  );
}
