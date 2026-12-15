'use client';

import Link from 'next/link';
import { LayoutGrid } from 'lucide-react';
import { query } from '@/lib/api';
import { useResource } from '@/lib/use-resource';
import { Photo, State, container } from './ui';

export default function CategorySlider() {
  const categories = useResource('categories');
  const items = categories.data ?? [];
  const midpoint = Math.ceil(items.length / 2);

  return (
    <nav aria-label="Shop by category" className="border-b border-line bg-white">
      <div className={container + ' py-3 sm:py-4'}>
        <State
          {...categories}
          empty={items.length === 0 && 'No categories available yet.'}
        >
          <ul className="flex flex-wrap justify-center gap-x-2 gap-y-2 sm:gap-x-3">
            {items.map((category, index) => (
              <li
                key={category._id}
                style={{
                  '--desktop-category-width': `min(8rem, calc(100% / ${midpoint} - 0.75rem))`,
                }}
                className={
                  'min-w-0 w-[calc((100%-1rem)/3)] min-[400px]:w-[calc((100%-1.5rem)/4)] sm:w-28 lg:w-(--desktop-category-width)' +
                  (index === midpoint ? ' lg:[break-before:always]' : '')
                }
              >
                <Link
                  href={'/shop?' + query({ category: category.slug || category._id })}
                  className="group flex h-full flex-col items-center rounded-lg px-1.5 py-2 text-center transition-colors hover:bg-paper focus-visible:bg-paper sm:px-2"
                >
                  <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-paper ring-1 ring-inset ring-line transition-colors group-hover:ring-saffron sm:size-14">
                    {category.image?.url ? (
                      <Photo
                        src={category.image.url}
                        alt=""
                        className="size-full object-contain p-1.5"
                      />
                    ) : (
                      <LayoutGrid size={21} className="text-ink/60" aria-hidden="true" />
                    )}
                  </span>

                  <span className="mt-1.5 w-full text-xs font-semibold leading-tight text-ink [overflow-wrap:anywhere] sm:text-sm">
                    {category.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </State>
      </div>
    </nav>
  );
}