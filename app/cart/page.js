'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from '@/components/store-provider';
import { Banner, Photo, State, container, panel, primary, secondary } from '@/components/ui';
import { money } from '@/lib/api';

export default function Cart() {
  const { cart, ready, cartError, refresh, mutate, busy } = useStore();
  const [error, setError] = useState(null);

  async function change(path, method, body) {
    setError(null);
    try { await mutate(path, method, body); }
    catch (failure) { setError(failure); }
  }

  return <><Banner title="Your cart" />
    <div className={container + ' py-8'}>
      <State loading={!ready} error={cartError} retry={refresh} empty={!cart.items.length && 'Your cart is empty.'}>
        <div className="store-enter grid items-start gap-6 lg:grid-cols-[1fr_350px]">
          <div className={panel}>
            {error && <p role="alert" className="mb-3 text-ember">{error.message}</p>}
            <ul className="divide-y divide-line">{cart.items.map(item => <li key={item.productId} className="flex flex-wrap items-center gap-3 py-4 first:pt-0 last:pb-0 sm:gap-4">
              <Link href={'/shop/' + item.productId}><Photo src={item.image} alt={item.name} className="h-20 w-20 rounded-sm bg-paper object-contain" /></Link>
              <div className="min-w-[120px] flex-1"><Link className="font-bold hover:text-ember" href={'/shop/' + item.productId}>{item.name}</Link>
                <p className="text-sm text-stone-600">{money(item.price)} each</p>{!item.available && <p className="text-sm text-ember">Reduce the quantity or remove this item.</p>}
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className="rounded-sm border border-line p-2 disabled:opacity-40" aria-label={'Decrease ' + item.name} disabled={busy || item.qty <= 1} onClick={() => change('cart/update', 'PUT', { productId: item.productId, qty: item.qty - 1 })}><Minus size={15} /></button>
                <span>{item.qty}</span>
                <button type="button" className="rounded-sm border border-line p-2 disabled:opacity-40" aria-label={'Increase ' + item.name} disabled={busy || item.qty >= item.stock || !item.available} onClick={() => change('cart/update', 'PUT', { productId: item.productId, qty: item.qty + 1 })}><Plus size={15} /></button>
              </div>
              <span className="font-bold">{money(item.lineTotal)}</span>
              <button type="button" aria-label={'Remove ' + item.name} disabled={busy} className="rounded-sm p-2 text-ember hover:bg-paper" onClick={() => change('cart/remove/' + item.productId, 'DELETE')}><Trash2 size={17} /></button>
            </li>)}</ul>
            <button type="button" disabled={busy} onClick={() => { if (window.confirm('Remove all items from your cart?')) change('cart/clear', 'DELETE'); }} className="mt-5 text-sm font-bold text-ember underline">Clear cart</button>
          </div>
          <aside className={panel + ' border-t-4 border-t-saffron'}><h2 className="font-display text-2xl font-semibold">Order summary</h2>
            <p className="my-4 flex justify-between font-extrabold"><span>Subtotal</span><span>{money(cart.subtotal)}</span></p>
            <p className="mb-4 text-sm text-stone-600">Courier charges may be payable separately for delivery.</p>
            {cart.items.every(item => item.available) ? <Link href="/checkout" className={primary + ' w-full'}>Checkout</Link> : <p className="text-sm font-bold text-ember">Update unavailable items before checkout.</p>}
          </aside>
        </div>
      </State>
      <Link className={secondary + ' mt-5'} href="/shop">Continue shopping</Link>
    </div>
  </>;
}
