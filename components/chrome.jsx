// 'use client';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { ChevronDown, Search, ShoppingBag, UserRound } from 'lucide-react';
// import { useEffect, useRef } from 'react';
// import { container } from './ui';
// import { useStore } from './store-provider';
// import { useResource } from '@/lib/use-resource';
// import { query } from '@/lib/api';
// import { socialProfiles } from '@/lib/business';

// function Brand() {
//   return <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="2 Brother Kitchen Solution home">
//     <img src="/brand.webp" width={46} height={46} alt="" className="rounded-sm" />
//     <span><span className="block font-display text-xl font-bold leading-none">2 BROTHER</span>
//     <span className="block pt-1 text-[10px] font-extrabold tracking-[.12em]">KITCHEN SOLUTION</span></span>
//   </Link>;
// }


// export function Header() {
//   const { cart, account } = useStore();
//   const { data: categories = [] } = useResource('categories');
//   const router = useRouter();
//   const header = useRef(null);
//   const spacer = useRef(null);

//   const count = cart.items.reduce((total, item) => total + item.qty, 0);

//   useEffect(() => {
//     const element = header.current;
//     const placeholder = spacer.current;
//     if (!element || !placeholder) return;

//     function updateHeight() {
//       placeholder.style.height = `${element.offsetHeight}px`;
//     }

//     updateHeight();
//     const observer = new ResizeObserver(updateHeight);
//     observer.observe(element);
//     return () => observer.disconnect();
//   }, []);

//   function handleSearch(event) {
//     event.preventDefault();
//     const search = String(new FormData(event.currentTarget).get('search') ?? '').trim();
//     router.push(search ? '/shop?' + query({ search }) : '/shop');
//   }

//   function closeMenu(event) {
//     event.currentTarget.closest('details')?.removeAttribute('open');
//   }

//   function handleMenuKeyDown(event) {
//     if (event.key !== 'Escape' || !event.currentTarget.open) return;
//     event.currentTarget.open = false;
//     event.currentTarget.querySelector('summary')?.focus();
//   }

//   const actionClass =
//     'relative inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-bold text-[#143F5F] hover:bg-[#EFF5F9] sm:px-3';

//   const menuLinkClass =
//     'block rounded-md px-3 py-2.5 text-sm text-[#143F5F] hover:bg-[#EFF5F9]';

//   return (
//     <>
//       <div ref={spacer} aria-hidden="true" className="h-[172px] lg:h-[144px]" />

//       <header
//         ref={header}
//         className="fixed inset-x-0 top-0 z-40 border-b border-line bg-white shadow-sm"
//       >
//         <div className="bg-[#143F5F] px-3 py-1.5 text-center text-[11px] font-semibold text-white sm:text-xs">
//           Commercial kitchen equipment
//           <span aria-hidden="true" className="mx-2 text-[#FF2A00]">•</span>
//           Self-pickup or delivery
//         </div>

//         <div className={container + ' grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 py-2.5 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-6 lg:py-3'}>
//           <Brand />

//           <form
//             role="search"
//             onSubmit={handleSearch}
//             className="col-span-2 row-start-2 flex min-w-0 overflow-hidden rounded-lg border border-[#143F5F]/25 bg-[#EFF5F9] focus-within:ring-2 focus-within:ring-[#143F5F]/30 lg:col-span-1 lg:col-start-2 lg:row-start-1"
//           >
//             <input
//               name="search"
//               type="search"
//               maxLength={120}
//               aria-label="Search products"
//               placeholder="Search kitchen equipment…"
//               className="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-sm text-[#143F5F] outline-none sm:px-4"
//             />
//             <button
//               type="submit"
//               aria-label="Search"
//               className="grid w-12 shrink-0 place-items-center bg-[#FF2A00] text-[#171717] hover:bg-[#ff502d] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#143F5F]"
//             >
//               <Search size={19} aria-hidden="true" />
//             </button>
//           </form>

//           <div className="col-start-2 row-start-1 flex items-center gap-0.5 lg:col-start-3">
//             <Link
//               href="/account"
//               className={actionClass}
//               aria-label={account ? 'My account' : 'Sign in'}
//             >
//               <UserRound size={20} aria-hidden="true" />
//               <span className="hidden sm:inline">{account ? 'Account' : 'Sign in'}</span>
//             </Link>

//             <Link href="/cart" className={actionClass} aria-label={`Cart, ${count} items`}>
//               <ShoppingBag size={20} aria-hidden="true" />
//               <span className="hidden sm:inline">Cart</span>
//               <span
//                 aria-hidden="true"
//                 className="absolute right-0 top-0 min-w-4 rounded-full bg-[#FF2A00] px-1 text-center text-[10px] leading-4 text-[#171717] sm:static"
//               >
//                 {count}
//               </span>
//             </Link>
//           </div>
//         </div>

//         <div className="border-t border-line bg-[#EFF5F9]">
//           <nav
//             aria-label="Main navigation"
//             className={container + ' flex items-center gap-3 text-xs font-bold text-[#143F5F] sm:gap-6 sm:text-sm'}
//           >
//             <details className="group relative shrink-0" onKeyDown={handleMenuKeyDown}>
//               <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-t-md bg-[#143F5F] px-2.5 text-white marker:hidden sm:px-4 [&::-webkit-details-marker]:hidden">
//                 Categories
//                 <ChevronDown size={15} aria-hidden="true" className="group-open:rotate-180" />
//               </summary>

//               <div className="absolute left-0 top-full z-30 max-h-[55vh] w-60 max-w-[85vw] overflow-auto rounded-b-lg border border-line bg-white p-2 shadow-xl">
//                 <Link href="/categories" onClick={closeMenu} className={menuLinkClass}>
//                   Browse all categories
//                 </Link>
//                 {categories.map(category => (
//                   <Link
//                     key={category._id}
//                     onClick={closeMenu}
//                     href={'/shop?' + query({ category: category.slug || category._id })}
//                     className={menuLinkClass}
//                   >
//                     {category.name}
//                   </Link>
//                 ))}
//               </div>
//             </details>

//             <Link href="/" className="hidden min-h-11 items-center hover:underline sm:inline-flex">
//               Home
//             </Link>
//             <Link href="/shop" className="inline-flex min-h-11 items-center hover:underline">
//               Shop
//             </Link>

//             <details className="group relative ml-auto shrink-0" onKeyDown={handleMenuKeyDown}>
//               <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 marker:hidden [&::-webkit-details-marker]:hidden">
//                 Information
//                 <ChevronDown size={15} aria-hidden="true" className="group-open:rotate-180" />
//               </summary>

//               <div className="absolute right-0 top-full z-30 w-48 rounded-b-lg border border-line bg-white p-2 shadow-xl">
//                 {[
//                   ['about', 'About us'],
//                   ['contact', 'Contact'],
//                   ['privacy', 'Privacy Policy'],
//                   ['shipping', 'Shipping Policy'],
//                 ].map(([path, label]) => (
//                   <Link key={path} href={'/' + path} onClick={closeMenu} className={menuLinkClass}>
//                     {label}
//                   </Link>
//                 ))}
//               </div>
//             </details>
//           </nav>
//         </div>
//       </header>
//     </>
//   );
// }

// export function Footer() {
//   return <footer className="mt-16 border-t border-line bg-paper text-ink">
//     <div className={container + ' grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]'}>
//       <div><Brand /><p className="mt-4 text-sm text-stone-700">Commercial equipment for kitchens, cafés and food-service businesses.</p>
//         <ul className="mt-4 flex flex-wrap gap-2" aria-label="Social media">
//           {['Instagram', 'Facebook', 'WhatsApp', 'YouTube'].map(label => {
//             const icon = label.toLowerCase();
//             const profile = socialProfiles.find(item => item.icon === icon);
//             const image = <img src={'/social/' + icon + '.svg'} alt="" width={17} height={17} />;
//             const style = 'grid size-10 place-items-center border border-line bg-white';
//             return <li key={icon}>{profile
//               ? <a href={profile.href} aria-label={label} target="_blank" rel="noopener noreferrer" className={style + ' hover:border-saffron'}>{image}</a>
//               : <span role="img" aria-label={label + ' preview'} title={label + ' · Link pending'} className={style}>{image}</span>}
//             </li>;
//           })}
//         </ul>
//       </div>
//       <div className="grid content-start gap-2 text-sm"><h2 className="mb-1 font-bold">Shop</h2><Link href="/shop">All equipment</Link><Link href="/categories">Categories</Link></div>
//       <div className="grid content-start gap-2 text-sm"><h2 className="mb-1 font-bold">Account</h2><Link href="/account">My account</Link><Link href="/cart">Shopping cart</Link></div>
//       <nav aria-label="Help and information" className="grid content-start gap-2 text-sm">
//         <h2 className="mb-1 font-bold">Information</h2>
//         {[['about', 'About us'], ['contact', 'Contact'], ['faq', 'FAQs'], ['delivery', 'Delivery & pickup'], ['privacy', 'Privacy Policy'], ['shipping', 'Shipping Policy']].map(([path, label]) =>
//           <Link key={path} href={'/' + path} className="hover:text-ember hover:underline">{label}</Link>)}
//       </nav>
//     </div>
//     <div className="border-t border-line">
//       <div className={container + ' flex flex-wrap items-center justify-between gap-5 py-6'}>
//         <p className="text-xs text-stone-700">© {new Date().getFullYear()} 2 Brother Kitchen Solution</p>
//         <div><p className="mb-2 text-xs font-semibold text-stone-700">Payment methods via Razorpay</p>
//           <ul className="flex flex-wrap gap-2">
//             {[['paytm', 'Paytm'], ['upi', 'UPI'], ['visa', 'Visa'], ['mastercard', 'Mastercard']].map(([logo, label]) =>
//               <li key={logo} className="grid h-10 w-[74px] place-items-center rounded-sm border border-line bg-white px-2">
//                 <img src={'/payments/' + logo + '.svg'} alt={label} width={56} height={24} className="h-6 w-full object-contain" loading="lazy" />
//               </li>)}
//             {['Net banking', 'Debit cards', 'Credit cards'].map(method => <li key={method} className="flex h-10 items-center gap-2 rounded-sm border border-line bg-white px-3 text-xs font-extrabold">{method !== 'Net banking' && <img src={'/payments/' + (method === 'Debit cards' ? 'visa' : 'mastercard') + '.svg'} alt="" className="h-5 w-8 object-contain" />}{method}</li>)}
//           </ul>
//         </div>
//       </div>
//     </div>
//   </footer>;
// }

'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown, Search, ShoppingBag, UserRound } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { query } from '@/lib/api';
import { socialProfiles } from '@/lib/business';
import { useStore } from './store-provider';
import { container } from './ui';

function Brand() {
  return (
    <Link
      href="/"
      className="flex min-w-0 items-center gap-2.5"
      aria-label="2 Brother Kitchen Solution home"
    >
      <img
        src="/brand.webp"
        width={46}
        height={46}
        alt=""
        className="shrink-0 rounded-sm"
      />
      <span>
        <span className="block font-display text-lg font-bold leading-none sm:text-xl">
          2 BROTHER
        </span>
        <span className="block pt-1 text-[10px] font-extrabold tracking-[.12em]">
          KITCHEN SOLUTION
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const { cart, account } = useStore();
  const router = useRouter();
  const header = useRef(null);
  const spacer = useRef(null);
  const count = cart.items.reduce((total, item) => total + item.qty, 0);

  useEffect(() => {
    const element = header.current;
    const placeholder = spacer.current;

    if (!element || !placeholder) return;

    function updateHeight() {
      placeholder.style.height = `${element.offsetHeight}px`;
    }

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  function handleSearch(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const search = String(form.get('search') ?? '').trim();

    router.push(search ? '/shop?' + query({ search }) : '/shop');
  }

  function closeMenu(event) {
    event.currentTarget.closest('details')?.removeAttribute('open');
  }

  function handleMenuKeyDown(event) {
    if (event.key !== 'Escape' || !event.currentTarget.open) return;

    event.currentTarget.open = false;
    event.currentTarget.querySelector('summary')?.focus();
  }

  const actionClass =
    'relative inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-bold text-[#143F5F] hover:bg-[#EFF5F9] sm:px-3';

  const navLinkClass =
    'inline-flex min-h-11 items-center whitespace-nowrap hover:underline';

  const menuLinkClass =
    'block rounded-md px-3 py-2.5 text-sm text-[#143F5F] hover:bg-[#EFF5F9]';

  return (
    <>
      <div ref={spacer} aria-hidden="true" className="h-[172px] lg:h-[144px]" />

      <header
        ref={header}
        className="fixed inset-x-0 top-0 z-40 border-b border-line bg-white shadow-sm"
      >
        <div className="bg-[#143F5F] px-3 py-1.5 text-center text-[11px] font-semibold text-white sm:text-xs">
          Commercial kitchen equipment
          <span aria-hidden="true" className="mx-2 text-[#FF2A00]">•</span>
          Self-pickup or delivery
        </div>

        <div
          className={container + ' grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 py-2.5 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-6 lg:py-3'}
        >
          <Brand />

          <form
            role="search"
            onSubmit={handleSearch}
            className="col-span-2 row-start-2 flex min-w-0 overflow-hidden rounded-lg border border-[#143F5F]/25 bg-[#EFF5F9] focus-within:ring-2 focus-within:ring-[#143F5F]/30 lg:col-span-1 lg:col-start-2 lg:row-start-1"
          >
            <input
              name="search"
              type="search"
              maxLength={120}
              aria-label="Search products"
              placeholder="Search kitchen equipment…"
              className="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-sm text-[#143F5F] outline-none sm:px-4"
            />
            <button
              type="submit"
              aria-label="Search"
              className="grid w-12 shrink-0 place-items-center bg-[#FF2A00] text-[#171717] hover:bg-[#ff502d] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#143F5F]"
            >
              <Search size={19} aria-hidden="true" />
            </button>
          </form>

          <div className="col-start-2 row-start-1 flex items-center gap-0.5 lg:col-start-3">
            <Link
              href="/account"
              className={actionClass}
              aria-label={account ? 'My account' : 'Sign in'}
            >
              <UserRound size={20} aria-hidden="true" />
              <span className="hidden sm:inline">
                {account ? 'Account' : 'Sign in'}
              </span>
            </Link>

            <Link href="/cart" className={actionClass} aria-label={`Cart, ${count} items`}>
              <ShoppingBag size={20} aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              <span
                aria-hidden="true"
                className="absolute right-0 top-0 min-w-4 rounded-full bg-[#FF2A00] px-1 text-center text-[10px] leading-4 text-[#171717] sm:static"
              >
                {count}
              </span>
            </Link>
          </div>
        </div>

        <div className="border-t border-line bg-[#EFF5F9]">
          <nav
            aria-label="Main navigation"
            className={container + ' flex flex-wrap items-center gap-x-3 gap-y-1 py-1 text-xs font-bold text-[#143F5F] sm:gap-x-6 sm:text-sm'}
          >
            <Link href="/" className={navLinkClass}>Home</Link>
            <Link href="/about" className={navLinkClass}>About Us</Link>
            <Link href="/shop" className={navLinkClass}>Shop</Link>

            <Link
              href="/categories"
              className="inline-flex min-h-11 items-center rounded-md bg-[#143F5F] px-3 text-center text-white transition-colors hover:bg-[#ff502d] sm:px-4"
            >
              Browse All Categories
            </Link>

            <details
              className="group relative ml-auto shrink-0"
              onKeyDown={handleMenuKeyDown}
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 marker:hidden [&::-webkit-details-marker]:hidden">
                Information
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className="group-open:rotate-180"
                />
              </summary>

              <div className="absolute right-0 top-full z-30 w-48 rounded-b-lg border border-line bg-white p-2 shadow-lg">
                {[
                  ['/contact', 'Contact'],
                  ['/privacy', 'Privacy Policy'],
                  ['/shipping', 'Shipping Policy'],
                ].map(([href, label]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMenu}
                    className={menuLinkClass}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </details>
          </nav>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-paper text-ink">
      <div className={container + ' grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]'}>
        <div>
          <Brand />

          <p className="mt-4 text-sm text-stone-700">
            Commercial equipment for kitchens, cafés and food-service businesses.
          </p>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Social media">
            {['Instagram', 'Facebook', 'WhatsApp', 'YouTube'].map(label => {
              const icon = label.toLowerCase();
              const profile = socialProfiles.find(item => item.icon === icon);
              const image = (
                <img src={'/social/' + icon + '.svg'} alt="" width={17} height={17} />
              );
              const style = 'grid size-10 place-items-center border border-line bg-white';

              return (
                <li key={icon}>
                  {profile ? (
                    <a
                      href={profile.href}
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={style + ' hover:border-saffron'}
                    >
                      {image}
                    </a>
                  ) : (
                    <span
                      role="img"
                      aria-label={label + ' preview'}
                      title={label + ' · Link pending'}
                      className={style}
                    >
                      {image}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="grid content-start gap-2 text-sm">
          <h2 className="mb-1 font-bold">Shop</h2>
          <Link href="/shop">All equipment</Link>
          <Link href="/categories">Categories</Link>
        </div>

        <div className="grid content-start gap-2 text-sm">
          <h2 className="mb-1 font-bold">Account</h2>
          <Link href="/account">My account</Link>
          <Link href="/cart">Shopping cart</Link>
        </div>

        <nav aria-label="Help and information" className="grid content-start gap-2 text-sm">
          <h2 className="mb-1 font-bold">Information</h2>
          {[
            ['/about', 'About us'],
            ['/contact', 'Contact'],
            ['/faq', 'FAQs'],
            ['/delivery', 'Delivery & pickup'],
            ['/privacy', 'Privacy Policy'],
            ['/shipping', 'Shipping Policy'],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="hover:text-ember hover:underline">
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t border-line">
        <div className={container + ' flex flex-wrap items-center justify-between gap-5 py-6'}>
          <p className="text-xs text-stone-700">
            © {new Date().getFullYear()} 2 Brother Kitchen Solution
          </p>

          <div>
            <p className="mb-2 text-xs font-semibold text-stone-700">
              Payment methods via Razorpay
            </p>

            <ul className="flex flex-wrap gap-2">
              {[
                ['paytm', 'Paytm'],
                ['upi', 'UPI'],
                ['visa', 'Visa'],
                ['mastercard', 'Mastercard'],
              ].map(([logo, label]) => (
                <li
                  key={logo}
                  className="grid h-10 w-[74px] place-items-center rounded-sm border border-line bg-white px-2"
                >
                  <img
                    src={'/payments/' + logo + '.svg'}
                    alt={label}
                    width={56}
                    height={24}
                    className="h-6 w-full object-contain"
                    loading="lazy"
                  />
                </li>
              ))}

              {[
                ['Net banking', null],
                ['Debit cards', 'visa'],
                ['Credit cards', 'mastercard'],
              ].map(([method, logo]) => (
                <li
                  key={method}
                  className="flex h-10 items-center gap-2 rounded-sm border border-line bg-white px-3 text-xs font-extrabold"
                >
                  {logo && (
                    <img
                      src={'/payments/' + logo + '.svg'}
                      alt=""
                      className="h-5 w-8 object-contain"
                    />
                  )}
                  {method}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}