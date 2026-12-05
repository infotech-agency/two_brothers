import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Mail, Phone, ShieldCheck, Truck, Headphones } from 'lucide-react';
import { Banner, container, panel, primary, secondary } from '@/components/ui';
import { contacts, socialProfiles } from '@/lib/business';

const pages = {
  about: {
    title: 'About 2 Brother Kitchen Solution',
    intro: 'Commercial kitchen equipment for restaurants, cafés and food-service teams.',
    sections: [
      ['Browse by kitchen task', 'Explore the catalog by category to find equipment for cooking, preparation and other kitchen tasks.'],
      ['Check the product details', 'Review the available product photos, specifications, price and stock before placing an order.'],
      ['Choose how to receive your order', 'Select self-pickup or delivery at checkout.']
    ]
  },
  contact: {
    title: 'Contact',
    intro: 'Reach out for help with products, pickup or delivery.',
    sections: [
      ['Product enquiries', 'Include the product name or item code so the team can identify the equipment.'],
      ['Existing orders', 'Include the order number shown on your confirmation and the email address used at checkout.']
    ]
  },
  faq: {
    title: 'Frequently asked questions',
    intro: 'Quick answers about buying equipment and receiving your order.',
    sections: [
      ['Can I order without an account?', 'Yes. You can check out as a guest. Google sign-in is available where configured.'],
      ['How can I see if a product is available?', 'Available stock is shown in the catalog. The store checks stock again when you place an order.'],
      ['Can I collect my order myself?', 'Yes. Choose self-pickup at checkout. There is no delivery fee for self-pickup.'],
      ['How are delivery charges handled?', 'Any delivery fee charged online appears before payment. If delivery is charged separately, checkout tells you before you pay for the equipment.'],
      ['How do I know my payment went through?', 'The storefront shows a payment confirmation and order number after the backend verifies the payment.']
    ]
  },
  delivery: {
    title: 'Delivery & pickup',
    intro: 'Choose self-pickup or delivery when you place your order.',
    sections: [
      ['Self-pickup', 'Select Self-pickup at checkout. Keep your order number handy and confirm collection arrangements with the store team before travelling.'],
      ['Courier delivery', 'Enter your delivery address at checkout. If the courier fee is included in the online checkout, you’ll see the amount before paying. If it is charged separately, the store confirms the amount before dispatch.'],
      ['Delivery timing', 'Contact the store team for order-specific timing and any special handling requirements.']
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    intro: 'How information is used when you browse or place an order through this storefront.',
    sections: [
      ['Order details', 'Checkout uses your name, email, phone number, delivery address when applicable, and optional GST information to process your order.'],
      ['Shopping cart and sign-in', 'The storefront uses browser storage to remember your guest cart and maintain your sign-in for the current session. If you use Google sign-in, the store receives the account information needed to identify you.'],
      ['Online payments', 'Payments are collected through Razorpay Checkout. The storefront uses payment references to verify the transaction and update the order.'],
      ['Privacy questions', 'Contact the store team if you have questions about the information associated with an order.']
    ]
  }
};

pages.shipping = { ...pages.delivery, title: 'Shipping Policy' };

const pageIcons = { contact: Headphones, privacy: ShieldCheck, delivery: Truck, shipping: Truck };

export function generateStaticParams() {
  return Object.keys(pages).map(information => ({ information }));
}

export async function generateMetadata({ params }) {
  const page = pages[(await params).information];
  return page ? { title: page.title, description: page.intro } : {};
}

export default async function InformationPage({ params }) {
  const { information } = await params;
  const page = Object.hasOwn(pages, information) ? pages[information] : null;
  if (!page) notFound();
  const canContact = contacts.email || contacts.phone || socialProfiles.length > 0;
  const Icon = pageIcons[information];
  return <>
    {information === 'faq' ? <Banner title={page.title}>{page.intro}</Banner> : (
      <section className="overflow-hidden bg-ink text-white">
        <div className={container + ' grid items-center gap-8 py-10 md:grid-cols-2 md:py-14'}>
          <div className="store-enter">
            <Link href="/" className="text-sm text-white/90 underline underline-offset-4">Home</Link>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl">{page.title}</h1>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/90">{page.intro}</p>
          </div>
          <div className="relative overflow-hidden rounded-lg border border-white/30">
            <img src="/kitchen.webp" alt="" className="h-48 w-full object-cover md:h-64" />
            {Icon && <span className="absolute bottom-4 left-4 grid size-14 place-items-center rounded-lg bg-white text-ink shadow-lg"><Icon size={26} aria-hidden="true" /></span>}
          </div>
        </div>
      </section>
    )}
    <div className={container + ' py-8 sm:py-12'}>
      <div className="mx-auto max-w-5xl space-y-4">
        {information === 'contact' && <section className={panel + ' border-t-4 border-t-saffron'}>
          <h2 className="font-display text-2xl font-semibold">Contact channels</h2>
          {canContact ? <div className="mt-4 flex flex-wrap gap-3">
            {contacts.email && <a className={secondary} href={'mailto:' + contacts.email}><Mail size={17} />Email us</a>}
            {contacts.phone && <a className={secondary} href={'tel:' + contacts.phone.replace(/[^+0-9]/g, '')}><Phone size={17} />Call us</a>}
            {socialProfiles.map(profile => <a key={profile.icon} href={profile.href} className={secondary}>{profile.label}</a>)}
          </div> : <p className="mt-2 text-stone-700">Contact details will be added here once confirmed.</p>}
        </section>}
        {page.sections.map(([title, detail]) => information === 'faq'
          ? <details key={title} className={panel + ' group'}><summary className="font-display text-xl font-semibold">{title}</summary><p className="mt-3 leading-relaxed text-stone-700">{detail}</p></details>
          : <section key={title} className={panel}><h2 className="font-display text-2xl font-semibold">{title}</h2><p className="mt-2 leading-relaxed text-stone-700">{detail}</p></section>)}
        <div className="flex flex-wrap gap-3 pt-2"><Link href="/shop" className={primary}>Browse equipment <ArrowRight size={16} /></Link>
          {information !== 'contact' && <Link href="/contact" className={secondary}>Contact</Link>}
        </div>
      </div>
    </div>
  </>;
}
