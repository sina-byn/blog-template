import { CircleAlert, Lightbulb } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

import type { MDXComponents } from 'mdx/types';

type AdmonitionProps = {
  title?: string;
  name?: 'note' | 'alert' | (string & {});
  children: React.ReactNode;
};

const components = {
  admonition: ({ name, title, children }: AdmonitionProps) => {
    const variant = name === 'alert' ? 'destructive' : 'default';

    return (
      <Alert variant={variant} className='admonition [&_~_.admonition]:mt-4'>
        {variant === 'destructive' ? (
          <CircleAlert className='size-4' />
        ) : (
          <Lightbulb className='size-4' />
        )}
        <AlertTitle className='capitalize'>{title}</AlertTitle>
        <AlertDescription>{children}</AlertDescription>
      </Alert>
    );
  },
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
