// 'use client';
// import { useRouter, useSearchParams } from 'next/navigation';
// import Link from 'next/link';
// import { query } from '@/lib/api';
// import { useResource } from '@/lib/use-resource';
// import { ProductGrid } from './catalog';
// import { Banner, State, container, field, primary, secondary } from './ui';

// export function Shop() {
//   const params = useSearchParams();
//   const router = useRouter();
//   const values = {
//     search: params.get('search') || '', category: params.get('category') || '',
//     sort: params.get('sort') || 'newest', minPrice: params.get('minPrice') || '', maxPrice: params.get('maxPrice') || ''
//   };
//   const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);
//   const list = useResource('products?' + query({ ...values, page, limit: 12 }));
//   const categories = useResource('categories');
//   const totalPages = Math.ceil((list.data?.total || 0) / 12);
//   return <>
//     <Banner title={categories.data?.find(row => (row.slug || row._id) === values.category)?.name || 'Shop equipment'}>{values.search && 'Results for “' + values.search + '”'}</Banner>
//     <div className={container + ' grid items-start gap-6 py-8 lg:grid-cols-[240px_1fr]'}>
//       <form key={JSON.stringify(values)} className="store-panel grid gap-3 rounded-sm border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-1" onSubmit={event => {
//         event.preventDefault();
//         router.push('/shop?' + query(Object.fromEntries(new FormData(event.currentTarget))));
//       }}>
//         <h2 className="font-display text-xl font-semibold sm:col-span-2 lg:col-span-1">Filter products</h2>
//         <label className="text-sm font-bold">Search<input className={field + ' mt-1'} name="search" defaultValue={values.search} maxLength={120} /></label>
//         <label className="text-sm font-bold">Category<select className={field + ' mt-1'} name="category" defaultValue={values.category}><option value="">All categories</option>
//         {values.category && !categories.data?.some(row => (row.slug || row._id) === values.category) && <option value={values.category}>{values.category}</option>}
//         {(categories.data || []).map(row => <option key={row._id} value={row.slug || row._id}>{row.name}</option>)}</select></label>
//         <label className="text-sm font-bold">Min price (₹)<input className={field + ' mt-1'} name="minPrice" type="number" min="0" max="99999999" step=".01" defaultValue={values.minPrice} /></label>
//         <label className="text-sm font-bold">Max price (₹)<input className={field + ' mt-1'} name="maxPrice" type="number" min="0" max="99999999" step=".01" defaultValue={values.maxPrice} /></label>
//         <label className="text-sm font-bold">Sort<select className={field + ' mt-1'} name="sort" defaultValue={values.sort}><option value="newest">Newest first</option><option value="price_asc">Price low to high</option><option value="price_desc">Price high to low</option><option value="name">Name</option></select></label>
//         <div className="flex items-end gap-2"><button className={primary + ' text-sm'}>Apply</button><Link href="/shop" className={secondary + ' text-sm'}>Reset</Link></div>
//       </form>
//       <div className="min-w-0">
//       <State {...list} empty={list.data?.products?.length === 0 && 'No products match these filters.'}>
//         <p className="mb-4 border-b border-line pb-3 text-sm font-bold text-stone-600">{list.data?.total || 0} products</p>
//         <ProductGrid products={list.data?.products || []} />
//       </State>
//       {totalPages > 1 && <nav aria-label="Product pages" className="mt-7 flex items-center justify-center gap-4">
//         {page > 1 && <Link className={secondary} href={'/shop?' + query({ ...values, page: page - 1 })}>Previous</Link>}
//         <span>Page {page} of {totalPages}</span>
//         {page < totalPages && <Link className={secondary} href={'/shop?' + query({ ...values, page: page + 1 })}>Next</Link>}
//       </nav>}
//       </div>
//     </div>
//   </>;
// }

'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { query } from '@/lib/api';
import { useResource } from '@/lib/use-resource';
import { ProductGrid } from './catalog';
import { State, container, field, primary, secondary } from './ui';

const PAGE_SIZE = 12;

const sortOptions = [
  { value: 'newest', label: 'Newest first' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
];

function shopHref(values = {}) {
  const search = query(values);
  return search ? `/shop?${search}` : '/shop';
}

export function Shop() {
  const params = useSearchParams();
  const router = useRouter();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceError, setPriceError] = useState('');

  const values = {
    search: params.get('search') || '',
    category: params.get('category') || '',
    sort: params.get('sort') || 'newest',
    minPrice: params.get('minPrice') || '',
    maxPrice: params.get('maxPrice') || '',
  };

  const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);
  const list = useResource(
    'products?' + query({ ...values, page, limit: PAGE_SIZE })
  );
  const categories = useResource('categories');

  const categoryRows = categories.data ?? [];
  const selectedCategory = categoryRows.find(
    row => (row.slug || row._id) === values.category
  );
  const products = list.data?.products ?? [];
  const total = list.data?.total ?? 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const activeFilterCount = [
    values.category,
    values.minPrice,
    values.maxPrice,
  ].filter(Boolean).length;

  const inputClass = `${field} mt-1 min-h-11 w-full min-w-0`;
  const filterButtonClass =
    'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-line bg-white px-3 text-sm font-bold text-ink hover:bg-paper';

  function applyFilters(event) {
    event.preventDefault();

    const next = Object.fromEntries(new FormData(event.currentTarget));
    next.search = next.search.trim();

    if (
      next.minPrice !== '' &&
      next.maxPrice !== '' &&
      Number(next.minPrice) > Number(next.maxPrice)
    ) {
      setPriceError('Max price must be equal to or greater than min price.');
      return;
    }

    setPriceError('');
    setFiltersOpen(false);
    router.push(shopHref(next));
  }

  function resetFilters() {
    setPriceError('');
    setFiltersOpen(false);
  }

  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className={container + ' py-5 sm:py-8'}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
            <Link href="/" className="font-medium hover:underline">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            {selectedCategory ? (
              <>
                <Link href="/shop" className="font-medium hover:underline">Shop</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page" className="break-words text-slate-600">
                  {selectedCategory.name}
                </span>
              </>
            ) : (
              <span aria-current="page" className="text-slate-600">Shop</span>
            )}
          </nav>

          <h1 className="mt-2 break-words font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {selectedCategory?.name || 'Shop equipment'}
          </h1>

          {values.search && (
            <p className="mt-2 break-words text-sm text-slate-600">
              Results for “{values.search}”
            </p>
          )}
        </div>
      </section>

      <div className={container + ' grid min-w-0 items-start gap-4 py-4 sm:py-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-6'}>
        <aside aria-label="Product filters" className="min-w-0">
          <button
            type="button"
            aria-controls="shop-filters"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen(open => !open)}
            className={filterButtonClass + ' w-full justify-between lg:hidden'}
          >
            <span className="inline-flex items-center gap-2">
              <SlidersHorizontal size={17} aria-hidden="true" />
              Filters &amp; sort
            </span>
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-saffron px-2 py-0.5 text-xs text-black">
                {activeFilterCount}
              </span>
            )}
          </button>

          <form
            id="shop-filters"
            key={JSON.stringify(values)}
            onSubmit={applyFilters}
            className={
              (filtersOpen ? 'grid' : 'hidden') +
              ' mt-2 min-w-0 gap-4 rounded-lg border border-line bg-white p-4 lg:mt-0 lg:grid'
            }
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-ink">
                Filter products
              </h2>
              <Link href="/shop" onClick={resetFilters} className="text-sm font-semibold text-ink underline">
                Reset
              </Link>
            </div>

            <label className="min-w-0 text-sm font-bold">
              Search
              <input
                className={inputClass}
                name="search"
                type="search"
                defaultValue={values.search}
                maxLength={120}
                placeholder="Search equipment"
              />
            </label>

            <label className="min-w-0 text-sm font-bold">
              Category
              <select className={inputClass} name="category" defaultValue={values.category}>
                <option value="">All categories</option>
                {values.category && !selectedCategory && (
                  <option value={values.category}>Selected category</option>
                )}
                {categoryRows.map(row => (
                  <option key={row._id} value={row.slug || row._id}>
                    {row.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="min-w-0 text-sm font-bold">
                Min price (₹)
                <input
                  className={inputClass}
                  name="minPrice"
                  type="number"
                  min="0"
                  max="99999999"
                  step=".01"
                  defaultValue={values.minPrice}
                  onChange={() => setPriceError('')}
                />
              </label>

              <label className="min-w-0 text-sm font-bold">
                Max price (₹)
                <input
                  className={inputClass}
                  name="maxPrice"
                  type="number"
                  min="0"
                  max="99999999"
                  step=".01"
                  defaultValue={values.maxPrice}
                  onChange={() => setPriceError('')}
                />
              </label>
            </div>

            {priceError && <p role="alert" className="text-sm text-red-700">{priceError}</p>}

            <label className="min-w-0 text-sm font-bold">
              Sort by
              <select className={inputClass} name="sort" defaultValue={values.sort}>
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <button type="submit" className={primary + ' min-h-11 w-full text-sm'}>
              Apply filters
            </button>
          </form>
        </aside>

        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-white px-3 py-3 sm:mb-4 sm:px-4">
            <p className="text-sm font-bold text-ink" aria-live="polite">
              {list.data ? `${total} ${total === 1 ? 'product' : 'products'}` : 'Products'}
            </p>
            {list.data && totalPages > 1 && (
              <span className="text-xs text-slate-600">Page {page} of {totalPages}</span>
            )}
          </div>

          <State
            {...list}
            empty={list.data?.products?.length === 0 && 'No products match these filters.'}
          >
            <ProductGrid products={products} />
          </State>

          {list.data && (page > 1 || totalPages > 1) && (
            <nav aria-label="Product pages" className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              {page > 1 && (
                <Link className={secondary + ' min-h-11 text-sm'} href={shopHref({ ...values, page: page - 1 })}>
                  <ChevronLeft size={16} aria-hidden="true" /> Previous
                </Link>
              )}

              <span className="px-1 text-sm font-semibold text-ink">
                Page {page}{totalPages >= page ? ` of ${totalPages}` : ''}
              </span>

              {page < totalPages && (
                <Link className={secondary + ' min-h-11 text-sm'} href={shopHref({ ...values, page: page + 1 })}>
                  Next <ChevronRight size={16} aria-hidden="true" />
                </Link>
              )}
            </nav>
          )}
        </div>
      </div>
    </>
  );
}