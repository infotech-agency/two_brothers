// 'use client';
// import { useState } from 'react';
// import Link from 'next/link';
// import { ArrowDownRight, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, ShieldCheck, Store, Truck } from 'lucide-react';
// import { query } from '@/lib/api';
// import { useResource } from '@/lib/use-resource';
// import { CategoryGrid, ProductGrid } from '@/components/catalog';
// import { State, container, primary, secondary } from '@/components/ui';

// const slides = [
//   ['Commercial kitchen equipment', 'Build a kitchen that keeps up.', 'Browse equipment for restaurants, cafés and food-service teams.', '/shop', 'Explore equipment'],
//   ['Equipment by department', 'Find the right fit for your kitchen.', 'Browse by category to find equipment for each station.', '/categories', 'Browse categories'],
//   ['Pickup and delivery', 'Plan how your equipment arrives.', 'Review pickup and delivery options before you order.', '/delivery', 'View delivery options']
// ];

// export default function Home() {
//   const [active, setActive] = useState(0);
//   const slide = slides[active];

//   function move(direction) {
//     setActive(index => (index + direction + slides.length) % slides.length);
//   }

//   const categories = useResource('categories');
//   const products = useResource('products?sort=newest&limit=8');
//   return <>
//     <section className="relative isolate grid min-h-[480px] overflow-hidden bg-ink text-white sm:min-h-[560px]" aria-label="Equipment highlights">
//       <img key={active} src="/kitchen.webp" alt="" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover hero-photo" />
//       <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#102c42] via-[#143f5fc9] to-[#143f5f25] max-sm:to-[#143f5fab]" />
//       <div key={active} className={container + ' hero-enter flex flex-col items-start justify-center py-24'}>
//         <p className="mb-4 border-l-4 border-saffron pl-3 text-sm font-bold uppercase tracking-widest">{slide[0]}</p>
//         <h1 className="max-w-[14ch] font-display text-[clamp(2.8rem,7vw,6rem)] font-bold leading-[.98] tracking-tight">{slide[1]}</h1>
//         <p className="mt-5 max-w-md text-base leading-relaxed sm:text-lg">{slide[2]}</p>
//         <Link href={slide[3]} className={primary + ' mt-7'}>{slide[4]} <ArrowDownRight size={19} /></Link>
//       </div>
//       <div className={container + ' absolute inset-x-0 bottom-5 flex items-center gap-2'} aria-label="Slider controls"><span className="mr-2 font-bold tabular-nums">{active + 1} / {slides.length}</span>
//         <button type="button" onClick={() => move(-1)} aria-label="Previous slide" className="grid size-11 place-items-center border border-white/60 hover:bg-white/20"><ChevronLeft /></button>
//         <button type="button" onClick={() => move(1)} aria-label="Next slide" className="grid size-11 place-items-center border border-white/60 hover:bg-white/20"><ChevronRight /></button>
//       </div>
//     </section>
//     <section className={container + ' pt-5'}>
//       <div className="mt-4 grid border border-line bg-white sm:grid-cols-3 sm:divide-x sm:divide-line">
//         {[[Store, 'Self-pickup', 'Collect your order'], [Truck, 'Delivery available', 'Courier charges apply separately if due'], [ShieldCheck, 'Razorpay checkout', 'Pay securely online']].map(([Icon, title, detail]) =>
//           <div key={title} className="flex items-center gap-3 border-b border-line px-4 py-4 last:border-b-0 sm:border-b-0 sm:px-5">
//             <span className="grid size-10 shrink-0 place-items-center bg-paper text-ember"><Icon size={20} /></span><div><p className="text-sm font-extrabold">{title}</p><p className="text-xs text-stone-600">{detail}</p></div>
//           </div>)}
//       </div>
//     </section>
//     <section className={container + ' py-12 sm:py-16'}>
//       <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4"><h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Shop by category</h2><Link href="/categories" className={secondary + ' text-sm'}>All categories</Link></div>
//       <State {...categories} empty={categories.data?.length === 0 && 'No categories available yet.'}><CategoryGrid categories={categories.data?.slice(0, 8) || []} /></State>
//     </section>
//     <section className="border-y border-line bg-paper py-12 sm:py-16">
//       <div className={container}>
//         <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4"><h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Latest equipment</h2><Link href="/shop" className={secondary + ' text-sm'}>View catalog <ArrowRight size={16} /></Link></div>
//         <State {...products} empty={products.data?.products?.length === 0 && 'No products available yet.'}><ProductGrid products={products.data?.products || []} /></State>
//       </div>
//     </section>
//     <section className="border-y border-line bg-paper py-14 sm:py-20" aria-labelledby="fulfillment-heading">
//       <div className={container}>
//         <h2 id="fulfillment-heading" className="font-display text-4xl font-bold tracking-tight">Pickup & delivery</h2>
//         <div className="mt-7 grid gap-4 md:grid-cols-2">
//           <article className="interactive-card rounded-xl border border-line bg-white p-6 sm:p-8">
//             <span className="grid size-12 place-items-center rounded-lg bg-paper text-ink"><Store size={26} aria-hidden="true" /></span>
//             <h3 className="mt-4 font-display text-2xl font-bold">Self pickup</h3>
//             <p className="mt-2 leading-relaxed">Choose self-pickup at checkout to collect your equipment without a courier fee. Confirm collection details with the store before travelling.</p>
//           </article>
//           <article className="interactive-card rounded-xl border border-line bg-white p-6 sm:p-8">
//             <span className="grid size-12 place-items-center rounded-lg bg-paper text-ink"><Truck size={26} aria-hidden="true" /></span>
//             <h3 className="mt-4 font-display text-2xl font-bold">Third-party delivery</h3>
//             <p className="mt-2 leading-relaxed">Choose delivery at checkout. The store confirms the courier and any separate charges before dispatch.</p>
//             <p className="mt-4 text-sm font-semibold">Examples of delivery providers</p>
//             <ul className="mt-2 flex flex-wrap gap-2">
//               {['Porter', 'Delhivery', 'Blue Dart', 'DTDC'].map(provider => <li key={provider} className="rounded-md border border-line bg-paper px-3 py-1.5 text-sm font-bold">{provider}</li>)}
//             </ul>
//             <p className="mt-3 text-sm">Availability depends on the destination and equipment size.</p>
//           </article>
//         </div>
//         <div className="mt-6 flex flex-wrap gap-3">
//           <Link href="/shipping" className={primary}>Read shipping policy <ArrowRight size={18} /></Link>
//           <Link href="/contact" className={secondary}>Contact the store</Link>
//         </div>
//       </div>
//     </section>
//     <section className={container + ' py-16 sm:py-20'}>
//       <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
//         <h2 className="font-display text-4xl font-bold tracking-tight">Before you buy</h2>
//         <Link href="/shop" className={secondary + ' text-sm'}>Compare equipment specs <ArrowRight size={16} /></Link>
//       </div>
//       <div className="mt-7 grid gap-4 md:grid-cols-3">
//         {[
//           ['Measure your space', 'Check the equipment dimensions against your counter, floor space and doorway before ordering.'],
//           ['Match your daily demand', 'Use the capacity and power specifications on the product page to decide what fits your kitchen.'],
//           ['Check pickup or delivery', 'Choose self-pickup or review delivery and any separate courier charges before checkout.']
//         ].map(([title, description]) => <article key={title} className="interactive-card rounded-xl border border-line border-t-4 border-t-saffron bg-paper p-6 shadow-sm">
//           <h3 className="font-display text-2xl font-semibold">{title}</h3>
//           <p className="mt-3 leading-relaxed">{description}</p>
//         </article>)}
//       </div>
//     </section>
//     <section className="border-t border-line bg-paper py-16 sm:py-20">
//       <div className={container + ' grid gap-8 lg:grid-cols-[1fr_2fr]'}>
//         <div>
//           <h2 className="font-display text-4xl font-bold tracking-tight">Frequently asked questions</h2>
//           <Link href="/faq" className={secondary + ' mt-5'}>View all FAQs <ArrowRight size={16} /></Link>
//         </div>
//         <div className="grid gap-3">
//           {[
//             ['Can I order without creating an account?', 'Yes. You can check out as a guest and enter your contact and fulfillment details during checkout.'],
//             ['Can I collect my order myself?', 'Yes. Select self-pickup at checkout. Check the delivery and pickup page for more details.'],
//             ['Are delivery charges included?', 'Review the checkout summary before paying. Courier charges may be confirmed and charged separately.'],
//             ['How do I check dimensions and power requirements?', 'Open the product page and read its specifications. If a detail is missing, contact us before ordering.'],
//             ['What payment methods can I use?', 'Available options appear in Razorpay at checkout and depend on the payment settings and your selected method.']
//           ].map(([question, answer]) => <details key={question} className="group border border-line bg-white transition-colors hover:border-ink/40">
//             <summary className="flex list-none items-center justify-between gap-4 p-5 font-bold [&::-webkit-details-marker]:hidden">{question}<ChevronDown className="shrink-0 transition-transform group-open:rotate-180" size={20} aria-hidden="true" /></summary>
//             <p className="store-enter px-5 pb-5 leading-relaxed">{answer}</p>
//           </details>)}
//         </div>
//       </div>
//     </section>
//   </>;
// }

'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Store,
  Truck,
} from 'lucide-react';
import { useResource } from '@/lib/use-resource';
import { CategoryGrid, ProductGrid } from '@/components/catalog';
import { State, container, primary, secondary } from '@/components/ui';
import CategorySlider from '@/components/category-slider';

const slides = [
  {
    label: 'Commercial kitchen equipment',
    title: 'Build a kitchen that keeps up.',
    description: 'Browse equipment for restaurants, cafés and food-service teams.',
    href: '/shop',
    action: 'Explore equipment',
  },
  {
    label: 'Equipment by department',
    title: 'Find the right fit for your kitchen.',
    description: 'Browse by category to find equipment for each station.',
    href: '/categories',
    action: 'Browse categories',
  },
  {
    label: 'Pickup and delivery',
    title: 'Plan how your equipment arrives.',
    description: 'Review pickup and delivery options before you order.',
    href: '/delivery',
    action: 'View delivery options',
  },
];

const storeBenefits = [
  [Store, 'Self-pickup', 'Collect your order'],
  [Truck, 'Delivery available', 'Courier charges may apply separately'],
  [ShieldCheck, 'Razorpay checkout', 'Pay securely online'],
];

const buyingTips = [
  [
    'Measure your space',
    'Check the equipment dimensions against your counter, floor space and doorway before ordering.',
  ],
  [
    'Match your daily demand',
    'Use the capacity and power specifications on the product page to decide what fits your kitchen.',
  ],
  [
    'Check pickup or delivery',
    'Choose self-pickup or review delivery and any separate courier charges before checkout.',
  ],
];

const faqs = [
  [
    'Can I order without creating an account?',
    'Yes. Check out as a guest and enter your contact and fulfillment details during checkout.',
  ],
  [
    'Can I collect my order myself?',
    'Yes. Select self-pickup at checkout. Confirm the collection details with the store before travelling.',
  ],
  [
    'Are delivery charges included?',
    'Review the checkout summary before paying. Courier charges may be confirmed and charged separately.',
  ],
  [
    'How do I check dimensions and power requirements?',
    'Open the product page and read its specifications. If a detail is missing, contact us before ordering.',
  ],
  [
    'What payment methods can I use?',
    'Available options appear in Razorpay at checkout and depend on the payment settings and your selected method.',
  ],
];

export default function Home() {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  const categories = useResource('categories');
  const products = useResource('products?sort=newest&limit=8');

  function move(direction) {
    setActive(index => (index + direction + slides.length) % slides.length);
  }

  const sliderButton =
    'grid size-11 shrink-0 place-items-center rounded-md border border-white/60 bg-ink/50 text-white transition-colors hover:bg-white/20';

  return (
    <>
      <section
        aria-label="Equipment highlights"
        className="relative isolate grid min-h-[390px] overflow-hidden bg-ink text-white sm:min-h-[500px]"
      >
        <img
          key={`hero-image-${active}`}
          src="/kitchen.webp"
          alt=""
          fetchPriority="high"
          className="hero-photo absolute inset-0 -z-20 size-full object-cover"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-[#102c42] via-[#143f5fc9] to-[#143f5f25] max-sm:to-[#143f5fab]"
        />

        <div
          key={`hero-copy-${active}`}
          className={container + ' hero-enter flex flex-col items-start justify-center pb-24 pt-10 sm:py-24'}
        >
          <p className="mb-4 border-l-4 border-saffron pl-3 text-xs font-bold uppercase tracking-widest sm:text-sm">
            {slide.label}
          </p>

          <h1 className="max-w-[15ch] font-display text-[clamp(2.15rem,6vw,5rem)] font-bold leading-[1.02] tracking-tight">
            {slide.title}
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/95 sm:text-lg">
            {slide.description}
          </p>

          <Link href={slide.href} className={primary + ' mt-6'}>
            {slide.action} <ArrowDownRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div
          role="group"
          aria-label="Slider controls"
          className={container + ' absolute inset-x-0 bottom-4 flex items-center gap-2'}
        >
          <span className="mr-2 text-sm font-bold tabular-nums" aria-live="polite">
            {active + 1} / {slides.length}
          </span>
          <button type="button" onClick={() => move(-1)} aria-label="Previous slide" className={sliderButton}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next slide" className={sliderButton}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </section>

      <section aria-label="Shopping options" className={container + ' pt-4 sm:pt-6'}>
        <ul className="grid overflow-hidden rounded-xl border border-line bg-white sm:grid-cols-3 sm:divide-x sm:divide-line">
          {storeBenefits.map(([Icon, title, detail]) => (
            <li
              key={title}
              className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 sm:border-b-0 sm:px-5 sm:py-4"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-md bg-paper text-ink">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-extrabold">{title}</p>
                <p className="text-xs text-stone-600">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={container + ' py-9 sm:py-14'}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
            Shop by category
          </h2>
          <Link href="/categories" className={secondary + ' text-sm'}>
            All categories <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <State {...categories} empty={categories.data?.length === 0 && 'No categories available yet.'}>
          <CategoryGrid categories={categories.data?.slice(0, 8) ?? []} />
        </State>
      </section>

      <section className="border-y border-line bg-paper py-9 sm:py-14">
        <div className={container}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
              Latest equipment
            </h2>
            <Link href="/shop" className={secondary + ' text-sm'}>
              View catalog <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <State {...products} empty={products.data?.products?.length === 0 && 'No products available yet.'}>
            <ProductGrid products={products.data?.products ?? []} />
          </State>
        </div>
      </section>
          <CategorySlider/>
      <section className="border-b border-line py-10 sm:py-16" aria-labelledby="fulfillment-heading">
        <div className={container}>
          <h2 id="fulfillment-heading" className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
            Pickup &amp; delivery
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-line bg-paper p-5 sm:p-7">
              <span className="grid size-11 place-items-center rounded-lg bg-white text-ink">
                <Store size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold sm:text-2xl">Self-pickup</h3>
              <p className="mt-2 text-sm leading-relaxed sm:text-base">
                Choose self-pickup at checkout to collect your equipment without a courier fee.
                Confirm collection details with the store before travelling.
              </p>
            </article>

            <article className="rounded-xl border border-line bg-paper p-5 sm:p-7">
              <span className="grid size-11 place-items-center rounded-lg bg-white text-ink">
                <Truck size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold sm:text-2xl">Third-party delivery</h3>
              <p className="mt-2 text-sm leading-relaxed sm:text-base">
                Choose delivery at checkout. The store confirms the courier and any separate
                charges before dispatch.
              </p>
              <p className="mt-4 text-sm font-semibold">Examples of delivery providers</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {['Porter', 'Delhivery', 'Blue Dart', 'DTDC'].map(provider => (
                  <li key={provider} className="rounded-md border border-line bg-white px-3 py-1.5 text-xs font-bold sm:text-sm">
                    {provider}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm">Availability depends on the destination and equipment size.</p>
            </article>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/shipping" className={primary}>
              Read shipping policy <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={secondary}>Contact the store</Link>
          </div>
        </div>
      </section>

      <section className={container + ' py-10 sm:py-16'}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">Before you buy</h2>
          <Link href="/shop" className={secondary + ' text-sm'}>
            View equipment specs <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {buyingTips.map(([title, description]) => (
            <article key={title} className="rounded-xl border border-line border-t-4 border-t-saffron bg-white p-5 sm:p-6">
              <h3 className="font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed sm:text-base">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-paper py-10 sm:py-16">
        <div className={container + ' grid gap-5 lg:grid-cols-[1fr_2fr] lg:gap-8'}>
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
              Frequently asked questions
            </h2>
            <Link href="/faq" className={secondary + ' mt-4'}>
              View all FAQs <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-lg border border-line bg-white">
                <summary className="flex min-h-11 list-none items-center justify-between gap-3 p-4 text-sm font-bold sm:text-base [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown
                    className="shrink-0 transition-transform group-open:rotate-180"
                    size={19}
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-4 pb-4 text-sm leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}