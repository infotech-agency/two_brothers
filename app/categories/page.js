'use client';
import { CategoryGrid } from '@/components/catalog';
import { Banner, State, container } from '@/components/ui';
import { useResource } from '@/lib/use-resource';

export default function Categories() {
  const result = useResource('categories');
  return <><Banner title="Shop by category">Browse equipment for each part of your kitchen.</Banner>
    <div className={container + ' py-8'}><State {...result} empty={result.data?.length === 0 && 'No categories available yet.'}>
      <CategoryGrid categories={result.data || []} />
    </State></div></>;
}
