// 'use client';
// import Link from 'next/link';
// import Script from 'next/script';
// import { useRouter, useSearchParams } from 'next/navigation';
// import { useEffect, useRef, useState } from 'react';
// import { useStore } from './store-provider';
// import { query } from '@/lib/api';
// import { Banner, container, panel, secondary } from './ui';

// const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

// export function Account() {
//   const { account, ready, signIn, signOut } = useStore();
//   const router = useRouter();
//   const params = useSearchParams();
//   const checkout = params.get('returnTo') === 'checkout';
//   const checkoutHref = '/checkout?' + query({ product: params.get('product'), qty: params.get('qty') });
//   const button = useRef(null);
//   const handle = useRef(null);
//   const inFlight = useRef(false);
//   const [loaded, setLoaded] = useState(false);
//   const [working, setWorking] = useState(false);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     handle.current = async ({ credential }) => {
//       if (inFlight.current) return;
//       inFlight.current = true;
//       setWorking(true);
//       setError('');
//       try {
//         await signIn(credential);
//         if (checkout) router.replace(checkoutHref);
//       } catch (failure) { setError(failure.message); }
//       finally { inFlight.current = false; setWorking(false); }
//     };
//   }, [signIn, checkout, checkoutHref, router]);

//   useEffect(() => {
//     if (!clientId || !loaded || !ready || account || !button.current) return;
//     window.google.accounts.id.initialize({ client_id: clientId, callback: response => handle.current?.(response) });
//     window.google.accounts.id.renderButton(button.current, { theme: 'outline', size: 'large', shape: 'rectangular' });
//   }, [loaded, ready, account]);

//   return <><Banner title={account ? 'My account' : 'Sign in'} />
//     {clientId && <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onReady={() => setLoaded(true)} onError={() => setError('Google Sign-In could not load.')} />}
//     <div className={container + ' py-8'}>
//       <div className={panel + ' store-enter mx-auto max-w-lg border-t-4 border-t-saffron'}>
//         {!ready ? <p role="status">Loading account…</p> : account ? <>
//           <h2 className="font-display text-2xl font-semibold">{account.name || 'Your profile'}</h2><p className="mt-1 break-words text-stone-600">{account.email}</p>
//           <button className={secondary + ' mt-5'} type="button" onClick={signOut}>Sign out</button>
//         </> : <>
//           <p className="mb-4 text-sm text-stone-600">Sign in to use your account cart.</p>
//           {clientId ? <div ref={button} /> : <p className="text-sm">Google Sign-In is unavailable. You can continue as a guest.</p>}
//           {working && <p role="status" className="mt-3 text-sm">Signing in…</p>}
//         </>}
//         {error && <p role="alert" className="mt-3 text-sm text-ember">{error}</p>}
//         <Link href={checkout ? checkoutHref : '/shop'} className="mt-5 block text-sm font-bold text-ember underline">{checkout ? 'Return to checkout' : 'Browse equipment'}</Link>
//       </div>
//     </div>
//   </>;
// }

'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { money, query } from '@/lib/api';
import { useStore } from './store-provider';
import { Banner, container, panel, secondary } from './ui';

const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

const orderDate = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
});

function statusLabel(status) {
  if (!status) return 'Unavailable';
  const label = status.replaceAll('_', ' ');
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function Account() {
  const { account, ready, signIn, signOut } = useStore();
  const router = useRouter();
  const params = useSearchParams();
  const checkout = params.get('returnTo') === 'checkout';
  const checkoutHref = '/checkout?' + query({
    product: params.get('product'),
    qty: params.get('qty'),
  });

  const button = useRef(null);
  const handle = useRef(null);
  const inFlight = useRef(false);
  const [loaded, setLoaded] = useState(false);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    handle.current = async ({ credential }) => {
      if (inFlight.current) return;

      inFlight.current = true;
      setWorking(true);
      setError('');

      try {
        await signIn(credential);
        if (checkout) router.replace(checkoutHref);
      } catch (failure) {
        setError(failure.message);
      } finally {
        inFlight.current = false;
        setWorking(false);
      }
    };
  }, [signIn, checkout, checkoutHref, router]);

  useEffect(() => {
    if (!clientId || !loaded || !ready || account || !button.current) return;

    const googleSignIn = window.google?.accounts?.id;
    if (!googleSignIn) return;

    googleSignIn.initialize({
      client_id: clientId,
      callback: response => handle.current?.(response),
    });

    googleSignIn.renderButton(button.current, {
      theme: 'outline',
      size: 'large',
      shape: 'rectangular',
    });
  }, [loaded, ready, account]);

  return (
    <>
      <Banner title={account ? 'My account' : 'Sign in'} />

      {clientId && (
        <Script
          src="https://accounts.google.com/gsi/client"
          strategy="afterInteractive"
          onReady={() => setLoaded(true)}
          onError={() => setError('Google Sign-In could not load.')}
        />
      )}

      <div className={container + ' py-8'}>
        <div className={panel + ' store-enter mx-auto max-w-2xl border-t-4 border-t-saffron'}>
          {!ready ? (
            <p role="status">Loading account…</p>
          ) : account ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="font-display text-2xl font-semibold">
                    {account.name || 'Your profile'}
                  </h2>
                  <p className="mt-1 break-words text-stone-600">{account.email}</p>
                </div>

                <button className={secondary} type="button" onClick={signOut}>
                  Sign out
                </button>
              </div>

              <MyOrders key={account.email} />
            </>
          ) : (
            <>
              <p className="mb-4 text-sm text-stone-600">
                Sign in to view your orders and use your account cart.
              </p>
              {clientId ? (
                <div ref={button} />
              ) : (
                <p className="text-sm">
                  Google Sign-In is unavailable. You can continue as a guest.
                </p>
              )}
              {working && (
                <p role="status" className="mt-3 text-sm">Signing in…</p>
              )}
            </>
          )}

          {error && <p role="alert" className="mt-3 text-sm text-ember">{error}</p>}

          <Link
            href={checkout ? checkoutHref : '/shop'}
            className="mt-5 block text-sm font-bold text-ember underline"
          >
            {checkout ? 'Return to checkout' : 'Browse equipment'}
          </Link>
        </div>
      </div>
    </>
  );
}

function MyOrders() {
  const { call } = useStore();
  const [page, setPage] = useState(1);
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    call(`orders/mine?page=${page}`, { signal: controller.signal })
      .then(data => {
        if (!controller.signal.aborted) {
          setResult({ page, revision, data });
        }
      })
      .catch(error => {
        if (!controller.signal.aborted) {
          setResult({ page, revision, error: error.message });
        }
      });

    return () => controller.abort();
  }, [call, page, revision]);

  const current = result?.page === page && result?.revision === revision
    ? result
    : null;

  return (
    <section aria-labelledby="my-orders-title" className="mt-8 border-t border-line pt-6">
      <h2 id="my-orders-title" className="font-display text-2xl font-semibold">
        My Orders
      </h2>

      {!current ? (
        <p role="status" className="mt-3 text-sm">Loading orders…</p>
      ) : current.error ? (
        <div className="mt-3">
          <p role="alert" className="text-sm">{current.error}</p>
          <button
            type="button"
            className={secondary + ' mt-3'}
            onClick={() => setRevision(value => value + 1)}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          {current.data.orders.length === 0 ? (
            <p className="mt-3 text-sm">No orders found.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {current.data.orders.map(order => (
                <li key={order._id} className="rounded-lg border border-line bg-paper p-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <p className="font-bold">{order.orderNumber}</p>
                    <p className="font-bold">{money(order.totalAmount)}</p>
                  </div>

                  <p className="mt-1 text-sm text-stone-600">
                    {orderDate.format(new Date(order.createdAt))}
                  </p>

                  <p className="mt-3 text-sm">
                    Payment: {statusLabel(order.payment?.status)}
                  </p>

                  <p className="text-sm">
                    {order.fulfillmentMethod === 'pickup' ? 'Self-pickup' : 'Delivery'}
                    {' · '}{statusLabel(order.orderStatus)}
                  </p>
                </li>
              ))}
            </ul>
          )}

          {(page > 1 || current.data.hasMore) && (
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                className={secondary}
                disabled={page === 1}
                onClick={() => setPage(value => value - 1)}
              >
                Previous
              </button>
              <button
                type="button"
                className={secondary}
                disabled={!current.data.hasMore}
                onClick={() => setPage(value => value + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}