import Link from 'next/link';

import { Zap, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';

type HeroSectionProps = Partial<{
  icon: React.ReactNode;
  heading: string;
  description: string;
  button: {
    text: string;
    icon: React.ReactNode;
    url: string;
  };
  trustText: string;
  imageSrc: string;
  imageAlt: string;
}>;

export const HeroSection = ({
  icon = <Sparkles className='size-6' />,
  heading = 'هوش مصنوعی، مدار آینده را شکل می‌دهد',
  description = 'در AI Orbit جدیدترین تحلیل‌ها، آموزش‌ها و ابزارهای هوش مصنوعی را دنبال کنید. ما به شما کمک می‌کنیم فناوری را بهتر بفهمید، سریع‌تر یاد بگیرید و آینده‌ را هوشمندانه‌تر بسازید.',
  button = {
    text: 'شروع سفر در مدار هوش مصنوعی',
    icon: <Zap className='ml-2 size-4' />,
    url: '/blog',
  },
  trustText,
  imageSrc = '/banner.png',
  imageAlt = 'banner',
}: HeroSectionProps) => {
  return (
    <section className='overflow-hidden py-32'>
      <div className='container'>
        <div className='flex flex-col gap-5'>
          <div className='relative flex flex-col gap-5'>
            <div
              style={{
                transform: 'translate(-50%, -50%)',
              }}
              className='absolute left-1/2 top-1/2 -z-10 mx-auto size-[800px] rounded-full border p-16 [mask-image:linear-gradient(to_top,transparent,transparent,white,white,white,transparent,transparent)] md:size-[1300px] md:p-32'
            >
              <div className='size-full rounded-full border p-16 md:p-32'>
                <div className='size-full rounded-full border'></div>
              </div>
            </div>
            <span className='mx-auto flex size-16 items-center justify-center rounded-full border md:size-20'>
              {icon}
            </span>
            <hgroup className='space-y-8 mt-6'>
              <h2 className='mx-auto max-w-5xl text-balance text-center text-3xl font-medium md:text-6xl'>
                {heading}
              </h2>
              <p className='text-muted-foreground-static mx-auto max-w-3xl text-center md:text-lg leading-9'>
                {description}
              </p>
            </hgroup>
            <div className='flex flex-col items-center justify-center gap-3 pb-12 pt-3'>
              <Button
                size='lg'
                asChild
                className='bg-primary-static text-primary-foreground-static hover:bg-primary-static/90'
              >
                <Link dir='ltr' href={button.url}>
                  {button.text} {button.icon}
                </Link>
              </Button>
              {trustText && (
                <div className='text-muted-foreground-static text-xs'>
                  {trustText}
                </div>
              )}
            </div>
          </div>
          <figure className='stack place-items-center'>
            <img
              src={imageSrc}
              alt={imageAlt}
              className='mx-auto h-[calc(100%_-_5px)] max-h-[524px] w-full max-w-5xl object-cover blur-[3px]'
            />
            <img
              src={imageSrc}
              alt={imageAlt}
              className='mx-auto h-full max-h-[524px] w-full max-w-5xl object-contain z-10'
            />
          </figure>
        </div>
      </div>
    </section>
  );
};
