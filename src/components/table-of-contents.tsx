import { Fragment } from 'react';

import { MDXMap, type MDXTableOfContents } from '@/lib/mdx';

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

type TableOfContentsProps = {
  pathname: string;
};

export function TableOfContents({ pathname }: TableOfContentsProps) {
  const { tableOfContents } = MDXMap.get(pathname);
  const tree = treeify(tableOfContents).at(0)?.children ?? [];

  return (
    <Accordion type='single' collapsible className='w-full'>
      <AccordionItem value='item-1'>
        <AccordionTrigger className='border-y rounded-none'>
          Table of Contents
        </AccordionTrigger>
        <AccordionContent className='flex flex-col gap-4 text-balance'>
          <RecursiveList items={tree} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

type RecursiveListProps = {
  items: TableOfContentsNode[];
};

function RecursiveList({ items }: RecursiveListProps) {
  if (items.length === 0) return null;

  return (
    <ul>
      {items.map((item, index) => (
        <Fragment key={index}>
          <li>{item.title}</li>
          <RecursiveList items={item.children} />
        </Fragment>
      ))}
    </ul>
  );
}

type TableOfContentsNode = {
  level: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  children: TableOfContentsNode[];
};

function treeify(tableOfContents: MDXTableOfContents) {
  const stack: TableOfContentsNode[] = [
    { level: 0, title: 'root', children: [] },
  ];

  const peek = () => stack.at(-1)!;

  for (const { level, title } of tableOfContents) {
    while (level <= peek().level) stack.pop();

    const node: TableOfContentsNode = { level, title, children: [] };
    peek().children.push(node);

    stack.push(node);
  }

  return stack;
}
