'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CircleCheck } from 'lucide-react';
import { money } from '@/lib/api';
import { container, panel, primary } from '@/components/ui';

export default function Confirmation() {
  const [receipt, setReceipt] = useState(undefined);
  useEffect(() => {
    try { setReceipt(JSON.parse(sessionStorage.getItem('2brother-receipt'))); }
    catch { setReceipt(null); }
  }, []);

  return <section className={container + ' py-12'}>
    <div className={panel + ' store-enter mx-auto max-w-lg border-t-4 border-t-saffron text-center'}>
      {receipt === undefined ? <p role="status">Loading confirmation…</p> : receipt ? <>
        <CircleCheck className="mx-auto mb-4 text-ember" size={42} />
        <h1 className="font-display text-4xl font-semibold">Payment confirmed</h1>
        <p className="mt-3 text-stone-700">Order <strong>{receipt.orderNumber}</strong></p>
        <p className="mt-2 text-stone-700">{receipt.fulfillmentMethod === 'pickup' ? 'Self-pickup' : 'Delivery'} · {money(receipt.totalAmount)}</p>
        {receipt.fulfillmentMethod === 'delivery' && receipt.shippingCharge === 0 && <p className="mt-3 text-sm text-stone-600">Courier charges will be confirmed separately before dispatch.</p>}
      </> : <h1 className="font-display text-3xl font-semibold">No confirmation for this session</h1>}
      <Link className={primary + ' mt-6'} href="/shop">Continue shopping</Link>
    </div>
  </section>;
}
