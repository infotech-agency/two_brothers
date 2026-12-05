import { Suspense } from 'react';
import { Account } from '@/components/account';

export const metadata = { title: 'My account' };
export default function Page() {
  return <Suspense fallback={<p className="p-8">Loading account…</p>}><Account /></Suspense>;
}
