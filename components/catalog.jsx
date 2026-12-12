'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { money, productURL, query } from '@/lib/api';
import { Photo, primary } from './ui';
import { useStore } from './store-provider';

export function AddToCart({ product, qty = 1 }) {
  const { mutate, busy, ready } = useStore();
  const [message, setMessage] = useState(null);
  const available = product.stock > 0 && product.price > 0;

  async function add() {
    setMessage(null);
    try {
      await mutate('cart/add', 'POST', { productId: product._id, qty });
      setMessage({ text: 'Added to cart.' });
    } catch (error) { setMessage({ text: error.message, error: true }); }
  }

  return <div>
    {/* <button onClick={add} className={primary + ' w-full text-sm'} type="button" disabled={!ready || !available || busy}>
      <ShoppingBag size={16} /> {available ? 'Add to cart' : 'Unavailable'}
    </button> */}
    <button
  onClick={add}
  type="button"
  disabled={!ready || !available || busy}
  className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-md bg-[#FF2A00] px-2 py-2 text-center text-xs font-extrabold text-[#171717] transition-colors hover:bg-[#ff502d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143F5F] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
>
  <ShoppingBag size={16} className="shrink-0" aria-hidden="true" />
  {available ? 'Add to cart' : 'Unavailable'}
</button>
    {message && <p role={message.error ? 'alert' : 'status'} className="store-enter mt-2 rounded bg-paper px-2 py-1 text-sm text-ink">{message.text}{!message.error && <> <Link href="/cart" className="font-bold text-ember underline">View cart</Link></>}</p>}
  </div>;
}

// export function ProductGrid({ products }) {
//   return <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
//     {products.map(product => <article key={product._id} className="store-enter interactive-card group flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-white shadow-sm transition hover:border-orange-300 hover:shadow-lg">
//       <Link href={productURL(product)} className="relative block overflow-hidden border-b border-line bg-paper">
//         <Photo src={product.images?.[0]?.url} alt={product.name} className="aspect-square w-full object-contain p-3 sm:p-5 transition duration-500 group-hover:scale-105" />
//       </Link>
//       <div className="flex flex-1 flex-col gap-2 p-3 sm:p-5">
//         {product.category?.name && <p className="text-xs font-bold text-ember">{product.category.name}</p>}
//         <Link href={productURL(product)} className="mb-auto break-words font-display text-lg font-semibold leading-tight hover:text-ember">{product.name}</Link>
//         {product.itemCode && <p className="text-xs text-stone-600">Item {product.itemCode}</p>}
//         <p className="mt-1 border-t border-line pt-2 text-lg font-extrabold">{product.price > 0 ? money(product.price) : 'Price unavailable'}</p>
//         {product.price > 0 && <p className={product.stock > 0 ? "text-xs font-bold text-green-800" : "text-xs text-stone-600"}>{product.stock > 0 ? "In stock" : "Out of stock"}</p>}
//         <AddToCart product={product} />
//       </div>
//     </article>)}
//   </div>;
// }

// export function CategoryGrid({ categories }) {
//   return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
//     {categories.map(category => <Link key={category._id} href={'/shop?' + query({ category: category.slug || category._id })}
//       className="store-enter interactive-card group overflow-hidden rounded-sm border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-ember/40 hover:shadow-[0_12px_32px_#19151212]">
//       <div className="overflow-hidden bg-paper"><Photo src={category.image?.url} alt={category.name} className="aspect-[5/3] w-full object-contain p-3 transition duration-500 group-hover:scale-105" /></div>
//       <div className="flex items-center justify-between gap-2 p-4"><h3 className="font-display text-lg font-semibold">{category.name}</h3><ArrowUpRight className="shrink-0 text-ember transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" size={19} /></div>
//     </Link>)}
//   </div>;
// }


export function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
      {products.map(product => {
        const href = productURL(product);
        const hasPrice = product.price > 0;
        const inStock = product.stock > 0;

        return (
          <article
            key={product._id}
            className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-white transition-shadow hover:shadow-md"
          >
            <Link href={href} className="block overflow-hidden bg-[#EFF5F9]">
              <Photo
                src={product.images?.[0]?.url}
                alt={product.name}
                className="aspect-square w-full object-contain p-2.5 transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:aspect-[4/3] sm:p-4"
              />
            </Link>

            <div className="flex flex-1 flex-col gap-2 p-2.5 sm:p-4">
              {product.category?.name && (
                <p className="truncate text-[11px] font-semibold text-slate-600 sm:text-xs">
                  {product.category.name}
                </p>
              )}

              <Link
                href={href}
                className="mb-auto line-clamp-2 min-h-10 break-words text-sm font-bold leading-5 text-[#143F5F] hover:underline sm:text-base"
              >
                {product.name}
              </Link>

              {product.itemCode && (
                <p className="truncate text-xs text-slate-600">Item {product.itemCode}</p>
              )}

              <p className="mt-1 break-words text-base font-extrabold tracking-tight text-[#143F5F] sm:text-xl">
                {hasPrice ? money(product.price) : 'Price unavailable'}
              </p>

              {hasPrice && (
                <p className={'text-xs font-semibold ' + (inStock ? 'text-green-800' : 'text-slate-600')}>
                  {inStock ? 'In stock' : 'Out of stock'}
                </p>
              )}

              <AddToCart product={product} />
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function CategoryGrid({ categories }) {
  return (
    <div className="grid snap-x snap-proximity auto-cols-[minmax(9rem,46%)] grid-flow-col gap-2.5 overflow-x-auto pb-3 sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
      {categories.map(category => (
        <Link
          key={category._id}
          href={'/shop?' + query({ category: category.slug || category._id })}
          className="group flex min-w-0 snap-start flex-col overflow-hidden rounded-lg border border-line bg-white transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#143F5F]"
        >
          <div className="overflow-hidden bg-[#EFF5F9]">
            <Photo
              src={category.image?.url}
              alt=""
              className="aspect-[5/3] w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>

          <div className="flex flex-1 items-center justify-between gap-2 p-3">
            <h3 className="min-w-0 break-words text-sm font-bold text-[#143F5F] sm:text-base">
              {category.name}
            </h3>
            <ArrowUpRight size={17} className="shrink-0 text-[#143F5F]" aria-hidden="true" />
          </div>
        </Link>
      ))}
    </div>
  );
}