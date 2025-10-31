import { Logo, LogoImage, LogoText } from '@/components/logo';
import { Separator } from './ui/separator';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';

type MenuItem = {
  title: string;
  links: {
    text: string;
    url: string;
  }[];
};

type FooterProps = {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  tagline?: string;
  menuItems?: MenuItem[];
  copyright?: string;
  bottomLinks?: {
    text: string;
    url: string;
  }[];
};

export const Footer = ({
  logo = {
    src: 'https://deifkwefumgah.cloudfront.net/shadcnblocks/block/block-1.svg',
    alt: 'AI Orbit logo',
    title: 'AI Orbit',
    url: '/',
  },
  tagline = 'بر مدار هوش مصنوعی',
  menuItems = [
    {
      title: 'بلاگ',
      links: [{ text: 'مقالات', url: '/blog' }],
    },
  ],
  copyright = `© ${new Date().getFullYear()} تمامی حقوق این وبسایت محفوظ می باشند.`,
  bottomLinks = [],
}: FooterProps) => {
  return (
    <section className='pt-32 pb-8'>
      <div>
        <footer>
          <Separator className='mb-24' />
          <div className='container grid grid-cols-2 gap-8 lg:grid-cols-6'>
            <div className='col-span-2 mb-8 lg:mb-0'>
              <div className='flex items-center gap-2 lg:justify-start'>
                <Logo url={logo.url} className='text-brand'>
                  <Sparkles className='size-5 shrink-0 -mt-1' />
                  <LogoText className='text-lg'>{logo.title}</LogoText>
                </Logo>
              </div>
              <p className='font-bold'>{tagline}</p>
            </div>
            {menuItems.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className='mb-4 font-bold'>{section.title}</h3>
                <ul className='text-muted-foreground space-y-4'>
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className='hover:text-primary font-medium'
                    >
                      <Link href={link.url}>{link.text}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Separator className='mt-24' />
          <div className='container text-muted-foreground flex flex-col justify-between gap-4 pt-8 text-sm font-medium md:flex-row md:items-center'>
            <p>{copyright}</p>
            <ul className='flex gap-4'>
              {bottomLinks.map((link, linkIdx) => (
                <li key={linkIdx} className='hover:text-primary underline'>
                  <Link href={link.url}>{link.text}</Link>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
};
