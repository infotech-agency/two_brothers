'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import { query } from '@/lib/api';
import { useResource } from '@/lib/use-resource';
import { Photo, State, container } from './ui';

const arrowClass =
  'grid size-10 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink hover:bg-paper';

export default function CategorySlider() {
  const track = useRef(null);
  const categories = useResource('categories');
  const items = categories.data ?? [];

  function scroll(direction) {
    const element = track.current;
    if (!element) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollBy({
      left: direction * Math.max(136, Math.round(element.clientWidth * 0.7)),
      behavior: reduceMotion ? 'instant' : 'smooth',
    });
  }

  return (
    <section
      aria-labelledby="category-slider-title"
      className="border-y border-line bg-paper py-8 sm:py-12"
    >
      <div className={container}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="category-slider-title"
            className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Explore categories
          </h2>

          <div className="flex items-center gap-3">
            <Link
              href="/categories"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-ink hover:underline"
            >
              View all <ArrowRight size={16} aria-hidden="true" />
            </Link>

            {items.length > 1 && (
              <div className="hidden gap-2 sm:flex">
                <button
                  type="button"
                  aria-label="Scroll categories left"
                  aria-controls="category-slider-track"
                  onClick={() => scroll(-1)}
                  className={arrowClass}
                >
                  <ChevronLeft size={19} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll categories right"
                  aria-controls="category-slider-track"
                  onClick={() => scroll(1)}
                  className={arrowClass}
                >
                  <ChevronRight size={19} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        <State
          {...categories}
          empty={categories.data?.length === 0 && 'No categories available yet.'}
        >
          <ul
            id="category-slider-track"
            ref={track}
            className="flex snap-x snap-proximity gap-3 overflow-x-auto overscroll-x-contain p-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
          >
            {items.map(category => (
              <li key={category._id} className="w-28 shrink-0 snap-start sm:w-36">
                <Link
                  href={'/shop?' + query({ category: category.slug || category._id })}
                  className="group flex h-full flex-col items-center gap-2 rounded-xl border border-line bg-white p-3 text-center transition-colors hover:border-saffron"
                >
                  <div className="grid size-16 place-items-center overflow-hidden rounded-lg bg-paper sm:size-20">
                    {category.image?.url ? (
                      <Photo
                        src={category.image.url}
                        alt=""
                        className="size-full object-contain p-1.5"
                      />
                    ) : (
                      <LayoutGrid size={24} className="text-ink/60" aria-hidden="true" />
                    )}
                  </div>
                  <span className="break-words text-xs font-bold leading-snug text-ink sm:text-sm">
                    {category.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </State>
      </div>
    </section>
  );
}