'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { query } from '@/lib/api';
import { useResource } from '@/lib/use-resource';
import { ProductGrid } from './catalog';
import { Banner, State, container, field, primary, secondary } from './ui';

export function Shop() {
  const params = useSearchParams();
  const router = useRouter();
  const values = {
    search: params.get('search') || '', category: params.get('category') || '',
    sort: params.get('sort') || 'newest', minPrice: params.get('minPrice') || '', maxPrice: params.get('maxPrice') || ''
  };
  const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);
  const list = useResource('products?' + query({ ...values, page, limit: 12 }));
  const categories = useResource('categories');
  const totalPages = Math.ceil((list.data?.total || 0) / 12);
  return <>
    <Banner title={categories.data?.find(row => (row.slug || row._id) === values.category)?.name || 'Shop equipment'}>{values.search && 'Results for “' + values.search + '”'}</Banner>
    <div className={container + ' grid items-start gap-6 py-8 lg:grid-cols-[240px_1fr]'}>
      <form key={JSON.stringify(values)} className="store-panel grid gap-3 rounded-sm border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-1" onSubmit={event => {
        event.preventDefault();
        router.push('/shop?' + query(Object.fromEntries(new FormData(event.currentTarget))));
      }}>
        <h2 className="font-display text-xl font-semibold sm:col-span-2 lg:col-span-1">Filter products</h2>
        <label className="text-sm font-bold">Search<input className={field + ' mt-1'} name="search" defaultValue={values.search} maxLength={120} /></label>
        <label className="text-sm font-bold">Category<select className={field + ' mt-1'} name="category" defaultValue={values.category}><option value="">All categories</option>
        {values.category && !categories.data?.some(row => (row.slug || row._id) === values.category) && <option value={values.category}>{values.category}</option>}
        {(categories.data || []).map(row => <option key={row._id} value={row.slug || row._id}>{row.name}</option>)}</select></label>
        <label className="text-sm font-bold">Min price (₹)<input className={field + ' mt-1'} name="minPrice" type="number" min="0" max="99999999" step=".01" defaultValue={values.minPrice} /></label>
        <label className="text-sm font-bold">Max price (₹)<input className={field + ' mt-1'} name="maxPrice" type="number" min="0" max="99999999" step=".01" defaultValue={values.maxPrice} /></label>
        <label className="text-sm font-bold">Sort<select className={field + ' mt-1'} name="sort" defaultValue={values.sort}><option value="newest">Newest first</option><option value="price_asc">Price low to high</option><option value="price_desc">Price high to low</option><option value="name">Name</option></select></label>
        <div className="flex items-end gap-2"><button className={primary + ' text-sm'}>Apply</button><Link href="/shop" className={secondary + ' text-sm'}>Reset</Link></div>
      </form>
      <div className="min-w-0">
      <State {...list} empty={list.data?.products?.length === 0 && 'No products match these filters.'}>
        <p className="mb-4 border-b border-line pb-3 text-sm font-bold text-stone-600">{list.data?.total || 0} products</p>
        <ProductGrid products={list.data?.products || []} />
      </State>
      {totalPages > 1 && <nav aria-label="Product pages" className="mt-7 flex items-center justify-center gap-4">
        {page > 1 && <Link className={secondary} href={'/shop?' + query({ ...values, page: page - 1 })}>Previous</Link>}
        <span>Page {page} of {totalPages}</span>
        {page < totalPages && <Link className={secondary} href={'/shop?' + query({ ...values, page: page + 1 })}>Next</Link>}
      </nav>}
      </div>
    </div>
  </>;
}
