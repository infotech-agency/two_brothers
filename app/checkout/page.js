import { Suspense } from 'react';
import { Checkout } from '@/components/checkout';

export const metadata = { title: 'Checkout' };
export default function Page() {
  return <Suspense fallback={<p className="p-8">Loading checkout…</p>}><Checkout /></Suspense>;
}
