'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown, Search, ShoppingBag, UserRound } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { container } from './ui';
import { useStore } from './store-provider';
import { useResource } from '@/lib/use-resource';
import { query } from '@/lib/api';
import { socialProfiles } from '@/lib/business';

function Brand() {
  return <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="2 Brother Kitchen Solution home">
    <img src="/brand.webp" width={46} height={46} alt="" className="rounded-sm" />
    <span><span className="block font-display text-xl font-bold leading-none">2 BROTHER</span>
    <span className="block pt-1 text-[10px] font-extrabold tracking-[.12em]">KITCHEN SOLUTION</span></span>
  </Link>;
}

export function Header() {
  const { cart, account } = useStore();
  const { data: categories = [] } = useResource('categories');
  const router = useRouter();
  const menu = useRef(null);
  const header = useRef(null);
  const spacer = useRef(null);
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      spacer.current.style.height = header.current.offsetHeight + 'px';
    });
    observer.observe(header.current);
    return () => observer.disconnect();
  }, []);
  const count = cart.items.reduce((total, item) => total + item.qty, 0);

  return <><div ref={spacer} aria-hidden="true" className="h-[174px] md:h-[126px]" /><header ref={header} className="fixed inset-x-0 top-0 z-40 border-b border-line bg-white shadow-[0_6px_32px_#17140f12]">
    <div className="bg-[#EFF5F9] py-2 text-center text-xs font-extrabold tracking-wide text-ink">
      Commercial kitchen equipment <span aria-hidden="true" className="mx-2 text-saffron">•</span> Self-pickup or delivery
    </div>
    <div className={container + ' flex flex-wrap items-center justify-between gap-3 py-4 md:gap-7'}>
      <Brand />
      <form className="order-last flex min-w-0 basis-full overflow-hidden rounded-sm border border-line bg-canvas md:order-none md:basis-0 md:flex-1"
        onSubmit={event => {
          event.preventDefault();
          const search = new FormData(event.currentTarget).get('search').trim();
          router.push('/shop?' + query({ search }));
        }}>
        <input name="search" type="search" maxLength={120} aria-label="Search products" placeholder="Search kitchen equipment…" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm" />
        <button className="grid w-12 place-items-center bg-saffron text-black transition hover:bg-[#ff502d]" aria-label="Search"><Search size={19} /></button>
      </form>
      <div className="flex items-center gap-4">
        <Link href="/account" className="flex items-center gap-2 text-sm font-bold hover:text-ember" aria-label={account ? 'My account' : 'Sign in'}>
          <UserRound size={20} /><span className="hidden sm:block">{account ? 'Account' : 'Sign in'}</span>
        </Link>
        <Link href="/cart" className="flex items-center gap-2 text-sm font-bold hover:text-ember" aria-label={'Cart, ' + count + ' items'}>
          <ShoppingBag size={21} /><span className="hidden sm:block">Cart</span><span className="min-w-6 rounded-full bg-orange-100 px-1.5 py-0.5 text-center text-xs text-ember">{count}</span>
        </Link>
      </div>
    </div>
    <div className="border-y border-line">
      <nav className={container + ' flex items-center gap-5 text-sm font-bold sm:gap-8'} aria-label="Main navigation">
        <details ref={menu} className="group relative" onKeyDown={event => { if (event.key === 'Escape') menu.current.open = false; }}>
          <summary className="flex list-none items-center gap-1.5 bg-saffron px-3 py-3 text-black marker:hidden sm:px-5 [&::-webkit-details-marker]:hidden">All categories <ChevronDown size={16} className="group-open:rotate-180" /></summary>
          <div className="absolute left-0 top-full z-30 max-h-72 w-64 overflow-auto rounded-b-sm border border-line bg-white p-2 shadow-xl">
            <Link onClick={() => { menu.current.open = false; }} href="/categories" className="block rounded-sm px-3 py-2 hover:bg-paper">Browse all categories</Link>
            {categories.map(category => <Link key={category._id} onClick={() => { menu.current.open = false; }} href={'/shop?' + query({ category: category.slug || category._id })} className="block rounded-sm px-3 py-2 hover:bg-paper">{category.name}</Link>)}
          </div>
        </details>
        <Link href="/" className="hover:text-ember">Home</Link>
        <Link href="/shop" className="hover:text-ember">Shop</Link>
        <Link href="/categories" className="hidden hover:text-ember sm:block">Categories</Link>
        <details className="relative ml-auto shrink-0">
          <summary className="flex list-none items-center gap-1 py-3 marker:hidden [&::-webkit-details-marker]:hidden">Information <ChevronDown size={16} /></summary>
          <div className="absolute right-0 z-30 w-48 rounded-b border border-line bg-white p-2 shadow-lg">
            {[['about', 'About us'], ['contact', 'Contact'], ['privacy', 'Privacy Policy'], ['shipping', 'Shipping Policy']].map(([path, label]) =>
              <Link key={path} href={'/' + path} onClick={event => { event.currentTarget.closest('details').open = false; }} className="block rounded px-3 py-2 hover:bg-paper">{label}</Link>)}
          </div>
        </details>
      </nav>
    </div>
  </header></>;
}

export function Footer() {
  return <footer className="mt-16 border-t border-line bg-paper text-ink">
    <div className={container + ' grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]'}>
      <div><Brand /><p className="mt-4 text-sm text-stone-700">Commercial equipment for kitchens, cafés and food-service businesses.</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Social media">
          {['Instagram', 'Facebook', 'WhatsApp', 'YouTube'].map(label => {
            const icon = label.toLowerCase();
            const profile = socialProfiles.find(item => item.icon === icon);
            const image = <img src={'/social/' + icon + '.svg'} alt="" width={17} height={17} />;
            const style = 'grid size-10 place-items-center border border-line bg-white';
            return <li key={icon}>{profile
              ? <a href={profile.href} aria-label={label} target="_blank" rel="noopener noreferrer" className={style + ' hover:border-saffron'}>{image}</a>
              : <span role="img" aria-label={label + ' preview'} title={label + ' · Link pending'} className={style}>{image}</span>}
            </li>;
          })}
        </ul>
      </div>
      <div className="grid content-start gap-2 text-sm"><h2 className="mb-1 font-bold">Shop</h2><Link href="/shop">All equipment</Link><Link href="/categories">Categories</Link></div>
      <div className="grid content-start gap-2 text-sm"><h2 className="mb-1 font-bold">Account</h2><Link href="/account">My account</Link><Link href="/cart">Shopping cart</Link></div>
      <nav aria-label="Help and information" className="grid content-start gap-2 text-sm">
        <h2 className="mb-1 font-bold">Information</h2>
        {[['about', 'About us'], ['contact', 'Contact'], ['faq', 'FAQs'], ['delivery', 'Delivery & pickup'], ['privacy', 'Privacy Policy'], ['shipping', 'Shipping Policy']].map(([path, label]) =>
          <Link key={path} href={'/' + path} className="hover:text-ember hover:underline">{label}</Link>)}
      </nav>
    </div>
    <div className="border-t border-line">
      <div className={container + ' flex flex-wrap items-center justify-between gap-5 py-6'}>
        <p className="text-xs text-stone-700">© {new Date().getFullYear()} 2 Brother Kitchen Solution</p>
        <div><p className="mb-2 text-xs font-semibold text-stone-700">Payment methods via Razorpay</p>
          <ul className="flex flex-wrap gap-2">
            {[['paytm', 'Paytm'], ['upi', 'UPI'], ['visa', 'Visa'], ['mastercard', 'Mastercard']].map(([logo, label]) =>
              <li key={logo} className="grid h-10 w-[74px] place-items-center rounded-sm border border-line bg-white px-2">
                <img src={'/payments/' + logo + '.svg'} alt={label} width={56} height={24} className="h-6 w-full object-contain" loading="lazy" />
              </li>)}
            {['Net banking', 'Debit cards', 'Credit cards'].map(method => <li key={method} className="flex h-10 items-center gap-2 rounded-sm border border-line bg-white px-3 text-xs font-extrabold">{method !== 'Net banking' && <img src={'/payments/' + (method === 'Debit cards' ? 'visa' : 'mastercard') + '.svg'} alt="" className="h-5 w-8 object-contain" />}{method}</li>)}
          </ul>
        </div>
      </div>
    </div>
  </footer>;
}
