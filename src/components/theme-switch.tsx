'use client';

import { useTheme } from 'next-themes';

import { Sun, Moon } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';

export function ThemeSwitch() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const isDark = theme === 'dark' || resolvedTheme === 'dark';

  const handleToggle = (checked: boolean) => {
    const theme = checked ? 'dark' : 'light';

    if (!document.startViewTransition) {
      return setTheme(theme);
    }

    const transition = document.startViewTransition(() => {
      setTheme(theme);
    });

    const endRadius = Math.hypot(window.innerWidth, window.innerHeight);

    transition.ready.then(() => {
      const root = document.documentElement;

      root.animate(
        {
          clipPath: [
            'circle(0px at 0px 0px)',
            `circle(${endRadius}px at 0px 0px)`,
          ],
        },
        {
          pseudoElement: '::view-transition-new(root)',
          easing: 'ease-in-out',
          duration: 500,
        }
      );
    });
  };

  return (
    <div dir='ltr' className='inline-flex items-center gap-1 relative w-fit'>
      <Switch
        className='cursor-pointer'
        checked={isDark}
        onCheckedChange={handleToggle}
      />
      <div
        className={cn(
          'grid place-items-center size-4 absolute text-foreground pointer-events-none',
          isDark ? 'right-px' : 'left-0'
        )}
      >
        {isDark ? <Moon size={12} /> : <Sun size={14} />}
      </div>
    </div>
  );
}
