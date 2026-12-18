// "use client";
// import Link from "next/link";
// import Script from "next/script";
// import { useEffect, useRef, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { ShieldCheck, Store, Truck } from "lucide-react";
// import { api, money, query } from "@/lib/api";
// import { useStore } from "./store-provider";
// import {
//   Banner,
//   State,
//   container,
//   field,
//   panel,
//   primary,
//   secondary,
// } from "./ui";
// import { openCheckout } from "@/lib/checkout";
// import { useResource } from "@/lib/use-resource";

// const pendingKey = "2brother-pending-verification";
// const receiptKey = "2brother-receipt";

// function Field({ name, label, defaultValue, ...props }) {
//   return (
//     <label className="block text-sm font-bold">
//       {label}
//       <input
//         name={name}
//         defaultValue={defaultValue}
//         className={field + " mt-1"}
//         {...props}
//       />
//     </label>
//   );
// }

// export function Checkout() {
//   const params = useSearchParams();
//   const product = params.get("product") || "";
//   const qty = Number(params.get("qty") || "1");
//   const itemError =
//     product &&
//     (!/^[a-f0-9]{24}$/i.test(product) ||
//       !Number.isInteger(qty) ||
//       qty < 1 ||
//       qty > 1000000);
//   const router = useRouter();
//   const directProduct = useResource(
//     product && !itemError ? "products/" + product : null,
//   );
//   const { cart, account, ready, cartError, refresh, call } = useStore();
//   const [method, setMethod] = useState("pickup");
//   const [prepared, setPrepared] = useState(null);
//   const [pending, setPending] = useState(null);
//   const [loaded, setLoaded] = useState(false);
//   const [scriptError, setScriptError] = useState(false);
//   const [working, setWorking] = useState(false);
//   const [message, setMessage] = useState("");
//   const lock = useRef(false);

//   useEffect(() => {
//     try {
//       setPending(JSON.parse(sessionStorage.getItem(pendingKey)));
//     } catch {}
//   }, []);

//   async function action(task) {
//     if (lock.current) return;
//     lock.current = true;
//     setWorking(true);
//     setMessage("");
//     try {
//       await task();
//     } catch (error) {
//       setMessage(error.message);
//     } finally {
//       lock.current = false;
//       setWorking(false);
//     }
//   }

//   function prepare(event) {
//     event.preventDefault();
//     const form = new FormData(event.currentTarget);
//     const read = (key) => String(form.get(key) || "").trim();
//     const customer = {
//       name: read("name"),
//       email: read("email"),
//       phone: read("phone"),
//     };
//     if (read("gstNumber")) customer.gstNumber = read("gstNumber").toUpperCase();
//     if (method === "delivery")
//       customer.address = Object.fromEntries(
//         ["line1", "line2", "city", "state", "pincode"].map((key) => [
//           key,
//           read(key),
//         ]),
//       );
//     return action(async () => {
//       const order = await call("orders/checkout", {
//         method: "POST",
//         body: {
//           customer,
//           fulfillmentMethod: method,
//           ...(product ? { items: [{ productId: product, qty }] } : {}),
//         },
//       });
//       const items = product
//         ? [
//             {
//               productId: product,
//               name: directProduct.data.name,
//               qty,
//               lineTotal: order.subtotal,
//             },
//           ]
//         : cart.items;
//       setPrepared({ order, customer, items });
//     });
//   }

//   async function verify(payment) {
//     const result = await api("payments/verify", {
//       method: "POST",
//       body: payment.response,
//     });
//     if (
//       result.paymentStatus !== "paid" ||
//       result.orderId !== payment.order.orderId
//     ) {
//       throw new Error("Payment is awaiting confirmation. Retry verification.");
//     }
//     sessionStorage.setItem(
//       receiptKey,
//       JSON.stringify({
//         orderId: result.orderId,
//         orderNumber: payment.order.orderNumber,
//         fulfillmentMethod: payment.order.fulfillmentMethod,
//         totalAmount: payment.order.totalAmount,
//         shippingCharge: payment.order.shippingCharge,
//       }),
//     );
//     sessionStorage.removeItem(pendingKey);
//     await refresh();
//     router.replace("/confirmation");
//   }

//   function pay() {
//     return action(async () => {
//       const response = await openCheckout(prepared.order, prepared.customer);
//       if (!response) {
//         setMessage("Checkout closed. You can reopen payment for this order.");
//         return;
//       }
//       const payment = {
//         order: prepared.order,
//         items: prepared.items,
//         response,
//       };
//       sessionStorage.setItem(pendingKey, JSON.stringify(payment));
//       setPending(payment);
//       await verify(payment);
//     });
//   }

//   const order = pending?.order || prepared?.order;
//   const displayedItems =
//     pending?.items ||
//     prepared?.items ||
//     (product
//       ? directProduct.data
//         ? [
//             {
//               productId: product,
//               name: directProduct.data.name,
//               qty,
//               lineTotal: directProduct.data.price * qty,
//             },
//           ]
//         : []
//       : cart.items);
//   const invalidProduct =
//     product &&
//     (itemError ||
//       (directProduct.data &&
//         (directProduct.data.price <= 0 || directProduct.data.stock < qty)));
//   const invalidCart =
//     !product &&
//     (cart.items.length === 0 || cart.items.some((item) => !item.available));

//   return (
//     <>
//       <Banner title="Checkout">
//         {account
//           ? "Signed in as " + account.email
//           : "Guest checkout is available."}
//       </Banner>
//       <Script
//         src="https://checkout.razorpay.com/v1/checkout.js"
//         strategy="afterInteractive"
//         onReady={() => setLoaded(true)}
//         onError={() => setScriptError(true)}
//       />
//       <div className={container + " py-8"}>
//         {!order &&
//         (!ready ||
//           directProduct.loading ||
//           directProduct.error ||
//           (!product && cartError)) ? (
//           <State
//             loading={!ready || directProduct.loading}
//             error={directProduct.error || cartError}
//             retry={product ? directProduct.retry : refresh}
//           />
//         ) : !order && (invalidProduct || invalidCart) ? (
//           <>
//             <p role="alert">
//               {invalidProduct
//                 ? "This product or quantity is unavailable."
//                 : "Your cart is empty or contains an unavailable product."}
//             </p>
//             <Link
//               className={secondary + " mt-4"}
//               href={product ? "/shop" : "/cart"}
//             >
//               {product ? "Browse equipment" : "Return to cart"}
//             </Link>
//           </>
//         ) : (
//           <div className="store-enter grid items-start gap-6 lg:grid-cols-[1fr_380px]">
//             <div className={panel}>
//               {account || order ? null : (
//                 <Link
//                   className="mb-4 inline-block text-sm font-bold text-ember underline"
//                   href={
//                     "/account?" +
//                     query({
//                       returnTo: "checkout",
//                       product,
//                       qty: product ? qty : undefined,
//                     })
//                   }
//                 >
//                   Sign in with Google
//                 </Link>
//               )}
//               {message && (
//                 <p
//                   role="alert"
//                   className="mb-4 rounded-sm bg-orange-50 p-3 text-sm text-ember"
//                 >
//                   {message}
//                 </p>
//               )}
//               <form onSubmit={prepare} hidden={!!order}>
//                 <h2 className="mb-4 font-display text-2xl font-semibold">
//                   Contact details
//                 </h2>
//                 <div className="grid gap-4 sm:grid-cols-2">
//                   <Field
//                     name="name"
//                     label="Full name"
//                     required
//                     maxLength={150}
//                     autoComplete="name"
//                     defaultValue={account?.name}
//                   />
//                   <Field
//                     name="email"
//                     label="Email"
//                     required
//                     type="email"
//                     autoComplete="email"
//                     defaultValue={account?.email}
//                   />
//                   <Field
//                     name="phone"
//                     label="Phone"
//                     required
//                     type="tel"
//                     maxLength={20}
//                     autoComplete="tel"
//                   />
//                   <Field
//                     name="gstNumber"
//                     label="GSTIN (optional)"
//                     maxLength={15}
//                   />
//                 </div>
//                 <fieldset className="mt-6">
//                   <legend className="mb-3 font-display text-2xl font-semibold">
//                     How would you like to receive it?
//                   </legend>
//                   <div className="grid gap-3 sm:grid-cols-2">
//                     {[
//                       [Store, "pickup", "Self-pickup", "No delivery fee"],
//                       [
//                         Truck,
//                         "delivery",
//                         "Delivery",
//                         "Extra charges based on courier service",
//                       ],
//                     ].map(([Icon, value, label, note]) => (
//                       <label
//                         key={value}
//                         className={
//                           "flex cursor-pointer items-center gap-3 rounded-sm border p-3 " +
//                           (method === value
//                             ? "border-ember bg-paper"
//                             : "border-line")
//                         }
//                       >
//                         <input
//                           type="radio"
//                           name="fulfillment"
//                           value={value}
//                           checked={method === value}
//                           onChange={() => setMethod(value)}
//                           className="accent-ember"
//                         />
//                         <Icon size={19} className="text-ember" />
//                         <span>
//                           <span className="block text-sm font-bold">
//                             {label}
//                           </span>
//                           <span className="block text-xs text-stone-600">
//                             {note}
//                           </span>
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </fieldset>
//                 {method === "delivery" && (
//                   <div className="mt-5 grid gap-4 sm:grid-cols-2">
//                     <Field
//                       name="line1"
//                       label="Street address"
//                       required
//                       maxLength={250}
//                       autoComplete="address-line1"
//                     />
//                     <Field
//                       name="line2"
//                       label="Apartment or landmark (optional)"
//                       maxLength={250}
//                       autoComplete="address-line2"
//                     />
//                     <Field
//                       name="city"
//                       label="City"
//                       required
//                       maxLength={250}
//                       autoComplete="address-level2"
//                     />
//                     <Field
//                       name="state"
//                       label="State"
//                       required
//                       maxLength={250}
//                       autoComplete="address-level1"
//                     />
//                     <Field
//                       name="pincode"
//                       label="PIN code"
//                       required
//                       pattern="[1-9][0-9]{5}"
//                       inputMode="numeric"
//                       autoComplete="postal-code"
//                     />
//                   </div>
//                 )}
//                 <button className={primary + " mt-6"} disabled={working}>
//                   {working ? "Preparing order…" : "Review order"}
//                 </button>
//               </form>
//               {order && (
//                 <>
//                   <h2 className="font-display text-2xl font-semibold">
//                     {pending ? "Payment verification" : "Review and pay"}
//                   </h2>
//                   <p className="mt-2 text-sm text-stone-600">
//                     Order {order.orderNumber} ·{" "}
//                     {order.fulfillmentMethod === "pickup"
//                       ? "Self-pickup"
//                       : "Delivery"}
//                   </p>
//                   {pending ? (
//                     <>
//                       <p className="mt-4 text-sm">
//                         If confirmation is delayed, retry verification for this
//                         payment.
//                       </p>
//                       <button
//                         className={primary + " mt-4"}
//                         disabled={working}
//                         onClick={() => action(() => verify(pending))}
//                       >
//                         {working ? "Verifying…" : "Verify payment"}
//                       </button>
//                     </>
//                   ) : (
//                     <div className="mt-5 flex flex-wrap gap-3">
//                       <button
//                         className={primary}
//                         type="button"
//                         disabled={working || !loaded}
//                         onClick={pay}
//                       >
//                         <ShieldCheck size={18} />
//                         {working
//                           ? "Processing…"
//                           : "Pay " + money(order.totalAmount)}
//                       </button>
//                       <button
//                         className={secondary}
//                         type="button"
//                         disabled={working}
//                         onClick={() => {
//                           setPrepared(null);
//                           setMessage("");
//                         }}
//                       >
//                         Edit details
//                       </button>
//                       {scriptError && (
//                         <p role="alert" className="w-full text-sm text-ember">
//                           Razorpay did not load. Refresh the page and try again.
//                         </p>
//                       )}
//                     </div>
//                   )}
//                 </>
//               )}
//             </div>
//             {/* <aside className={panel + " border-t-4 border-t-saffron"}>
//               <h2 className="mb-4 font-display text-2xl font-semibold">
//                 Order summary
//               </h2>
//               {displayedItems.length > 0 && (
//                 <ul className="mb-4 space-y-2 text-sm">
//                   {displayedItems.map((item) => (
//                     <li
//                       key={item.productId}
//                       className="flex justify-between gap-3"
//                     >
//                       <span>
//                         {item.name} × {item.qty}
//                       </span>
//                       <span>{money(item.lineTotal)}</span>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//               <dl className="space-y-3 text-sm">
//                 <div className="flex justify-between gap-3">
//                   <dt>Subtotal</dt>
//                   <dd>
//                     {order
//                       ? money(order.subtotal)
//                       : product
//                         ? displayedItems[0]
//                           ? money(displayedItems[0].lineTotal)
//                           : "Shown at review"
//                         : money(cart.subtotal)}
//                   </dd>
//                 </div>
//                 <div className="flex justify-between gap-3">
//                   <dt>Delivery</dt>
//                   <dd className="max-w-[65%] text-right">
//                     {(order?.fulfillmentMethod || method) === "pickup"
//                       ? "Free self-pickup"
//                       : order?.shippingCharge > 0
//                         ? money(order.shippingCharge)
//                         : "Charged separately"}
//                   </dd>
//                 </div>
//                 {order && (
//                   <div className="flex justify-between border-t border-line pt-3 text-base font-extrabold">
//                     <dt>
//                       Pay online
//                       {order.fulfillmentMethod === "delivery" &&
//                       !(order.shippingCharge > 0)
//                         ? " (equipment only)"
//                         : ""}
//                     </dt>
//                     <dd>{money(order.totalAmount)}</dd>
//                   </div>
//                 )}
//               </dl>
//               {(order?.fulfillmentMethod || method) === "delivery" &&
//                 !(order?.shippingCharge > 0) && (
//                   <p className="mt-4 border-l-2 border-saffron bg-paper p-3 text-sm text-stone-700">
//                     Delivery charges are extra and depend on the courier service
//                     used. We’ll confirm the charge separately before dispatch.
//                   </p>
//                 )}
//             </aside> */}
//             <aside className={panel + " border-t-4 border-t-saffron"}>
//   <h2 className="mb-4 font-display text-2xl font-semibold">
//     Order summary
//   </h2>
//   {displayedItems.length > 0 && (
//     <ul className="mb-4 space-y-2 text-sm">
//       {displayedItems.map((item) => (
//         <li
//           key={item.productId}
//           className="flex justify-between gap-3"
//         >
//           <span>
//             {item.name} × {item.qty}
//           </span>
//           <span>{money(item.lineTotal)}</span>
//         </li>
//       ))}
//     </ul>
//   )}
//   <dl className="space-y-3 text-sm">
//     <div className="flex justify-between gap-3">
//       <dt>Subtotal</dt>
//       <dd>
//         {order
//           ? money(order.subtotal)
//           : product
//             ? displayedItems[0]
//               ? money(displayedItems[0].lineTotal)
//               : "Shown at review"
//             : money(cart.subtotal)}
//       </dd>
//     </div>
//     <div className="flex justify-between gap-3">
//       <dt className="font-bold">GST</dt>
//       <dd className="font-bold">Price + 18% GST</dd>
//     </div>
//     <div className="flex justify-between gap-3">
//       <dt>Delivery</dt>
//       <dd className="max-w-[65%] text-right">
//         {(order?.fulfillmentMethod || method) === "pickup"
//           ? "Free self-pickup"
//           : order?.shippingCharge > 0
//             ? money(order.shippingCharge)
//             : "Charged separately"}
//       </dd>
//     </div>
//     {order && (
//       <div className="flex justify-between border-t border-line pt-3 text-base font-extrabold">
//         <dt>
//           Pay online
//           {order.fulfillmentMethod === "delivery" &&
//           !(order.shippingCharge > 0)
//             ? " (equipment only)"
//             : ""}
//         </dt>
//         <dd>{money(order.totalAmount)}</dd>
//       </div>
//     )}
//   </dl>
//   {(order?.fulfillmentMethod || method) === "delivery" &&
//     !(order?.shippingCharge > 0) && (
//       <p className="mt-4 border-l-2 border-saffron bg-paper p-3 text-sm text-stone-700">
//         Delivery charges are extra and depend on the courier service
//         used. We'll confirm the charge separately before dispatch.
//       </p>
//     )}
// </aside>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldCheck, Store, Truck } from "lucide-react";
import { api, money, query } from "@/lib/api";
import { openCheckout } from "@/lib/checkout";
import { useResource } from "@/lib/use-resource";
import { useStore } from "./store-provider";
import {
  Banner,
  State,
  container,
  field,
  panel,
  primary,
  secondary,
} from "./ui";

const pendingKey = "2brother-pending-verification";
const receiptKey = "2brother-receipt";
const GST_RATE = 18;

const fulfillmentOptions = [
  [Store, "pickup", "Self-pickup", "No delivery fee"],
  [Truck, "delivery", "Delivery", "Extra charges based on courier service"],
];

function Field({ name, label, defaultValue, ...props }) {
  return (
    <label className="block text-sm font-bold">
      {label}
      <input
        name={name}
        defaultValue={defaultValue}
        className={field + " mt-1"}
        {...props}
      />
    </label>
  );
}

export function Checkout() {
  const router = useRouter();
  const params = useSearchParams();
  const product = params.get("product") || "";
  const qty = Number(params.get("qty") || "1");
  const itemError =
    product &&
    (!/^[a-f0-9]{24}$/i.test(product) ||
      !Number.isInteger(qty) ||
      qty < 1 ||
      qty > 1000000);

  const directProduct = useResource(
    product && !itemError ? "products/" + product : null,
  );
  const { cart, account, ready, cartError, refresh, call } = useStore();

  const [method, setMethod] = useState("pickup");
  const [prepared, setPrepared] = useState(null);
  const [pending, setPending] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [scriptError, setScriptError] = useState(false);
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState("");
  const lock = useRef(false);

  useEffect(() => {
    try {
      setPending(JSON.parse(sessionStorage.getItem(pendingKey)));
    } catch {}
  }, []);

  async function action(task) {
    if (lock.current) return;
    lock.current = true;
    setWorking(true);
    setMessage("");

    try {
      await task();
    } catch (error) {
      setMessage(error.message);
    } finally {
      lock.current = false;
      setWorking(false);
    }
  }

  function prepare(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const read = (key) => String(form.get(key) || "").trim();
    const customer = {
      name: read("name"),
      email: read("email"),
      phone: read("phone"),
    };

    if (read("gstNumber")) {
      customer.gstNumber = read("gstNumber").toUpperCase();
    }

    if (method === "delivery") {
      customer.address = Object.fromEntries(
        ["line1", "line2", "city", "state", "pincode"].map((key) => [
          key,
          read(key),
        ]),
      );
    }

    return action(async () => {
      const order = await call("orders/checkout", {
        method: "POST",
        body: {
          customer,
          fulfillmentMethod: method,
          ...(product ? { items: [{ productId: product, qty }] } : {}),
        },
      });

      const items = product
        ? [
            {
              productId: product,
              name: directProduct.data.name,
              qty,
              lineTotal: order.subtotal,
            },
          ]
        : cart.items;

      setPrepared({ order, customer, items });
    });
  }

  async function verify(payment) {
    const result = await api("payments/verify", {
      method: "POST",
      body: payment.response,
    });

    if (
      result.paymentStatus !== "paid" ||
      result.orderId !== payment.order.orderId
    ) {
      throw new Error("Payment is awaiting confirmation. Retry verification.");
    }

    sessionStorage.setItem(
      receiptKey,
      JSON.stringify({
        orderId: result.orderId,
        orderNumber: payment.order.orderNumber,
        fulfillmentMethod: payment.order.fulfillmentMethod,
        totalAmount: payment.order.totalAmount,
        gstAmount: payment.order.gstAmount,
        shippingCharge: payment.order.shippingCharge,
      }),
    );

    sessionStorage.removeItem(pendingKey);
    await refresh();
    router.replace("/confirmation");
  }

  function pay() {
    return action(async () => {
      const response = await openCheckout(prepared.order, prepared.customer);

      if (!response) {
        setMessage("Checkout closed. You can reopen payment for this order.");
        return;
      }

      const payment = {
        order: prepared.order,
        items: prepared.items,
        response,
      };

      sessionStorage.setItem(pendingKey, JSON.stringify(payment));
      setPending(payment);
      await verify(payment);
    });
  }

  const order = pending?.order || prepared?.order;
  const displayedItems =
    pending?.items ||
    prepared?.items ||
    (product
      ? directProduct.data
        ? [
            {
              productId: product,
              name: directProduct.data.name,
              qty,
              lineTotal: (Math.round(directProduct.data.price * 100) * qty) / 100,
            },
          ]
        : []
      : cart.items);

  const estimatePaise = displayedItems.length
    ? Math.round((product ? displayedItems[0].lineTotal : cart.subtotal) * 100)
    : null;
  const estimatedGstPaise =
    estimatePaise == null ? null : Math.round((estimatePaise * GST_RATE) / 100);

  const subtotal = order
    ? order.subtotal
    : estimatePaise == null
      ? null
      : estimatePaise / 100;

  const gstAmount = order
    ? order.gstAmount
    : estimatedGstPaise == null
      ? null
      : estimatedGstPaise / 100;

  const payable = order
    ? order.totalAmount
    : estimatePaise == null
      ? null
      : (estimatePaise + estimatedGstPaise) / 100;

  const pickup = (order?.fulfillmentMethod || method) === "pickup";
  const separateDelivery = order && !pickup && !(order.shippingCharge > 0);

  const invalidProduct =
    product &&
    (itemError ||
      (directProduct.data &&
        (directProduct.data.price <= 0 || directProduct.data.stock < qty)));

  const invalidCart =
    !product &&
    (cart.items.length === 0 || cart.items.some((item) => !item.available));

  return (
    <>
      <Banner title="Checkout">
        {account
          ? "Signed in as " + account.email
          : "Guest checkout is available."}
      </Banner>

      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onReady={() => setLoaded(true)}
        onError={() => setScriptError(true)}
      />

      <div className={container + " py-8"}>
        {!order &&
        (!ready ||
          directProduct.loading ||
          directProduct.error ||
          (!product && cartError)) ? (
          <State
            loading={!ready || directProduct.loading}
            error={directProduct.error || cartError}
            retry={product ? directProduct.retry : refresh}
          />
        ) : !order && (invalidProduct || invalidCart) ? (
          <>
            <p role="alert">
              {invalidProduct
                ? "This product or quantity is unavailable."
                : "Your cart is empty or contains an unavailable product."}
            </p>
            <Link
              className={secondary + " mt-4"}
              href={product ? "/shop" : "/cart"}
            >
              {product ? "Browse equipment" : "Return to cart"}
            </Link>
          </>
        ) : (
          <div className="store-enter grid items-start gap-6 lg:grid-cols-[1fr_380px]">
            <div className={panel}>
              {!account && !order && (
                <Link
                  className="mb-4 inline-block text-sm font-bold text-ember underline"
                  href={
                    "/account?" +
                    query({
                      returnTo: "checkout",
                      product,
                      qty: product ? qty : undefined,
                    })
                  }
                >
                  Sign in with Google
                </Link>
              )}

              {message && (
                <p
                  role="alert"
                  className="mb-4 rounded-sm bg-orange-50 p-3 text-sm text-ember"
                >
                  {message}
                </p>
              )}

              <form onSubmit={prepare} hidden={!!order}>
                <h2 className="mb-4 font-display text-2xl font-semibold">
                  Contact details
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    name="name"
                    label="Full name"
                    required
                    maxLength={150}
                    autoComplete="name"
                    defaultValue={account?.name}
                  />
                  <Field
                    name="email"
                    label="Email"
                    required
                    type="email"
                    autoComplete="email"
                    defaultValue={account?.email}
                  />
                  <Field
                    name="phone"
                    label="Phone"
                    required
                    type="tel"
                    maxLength={20}
                    autoComplete="tel"
                  />
                  <Field
                    name="gstNumber"
                    label="GSTIN (optional)"
                    maxLength={15}
                  />
                </div>

                <fieldset className="mt-6">
                  <legend className="mb-3 font-display text-2xl font-semibold">
                    How would you like to receive it?
                  </legend>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {fulfillmentOptions.map(([Icon, value, label, note]) => (
                      <label
                        key={value}
                        className={
                          "flex cursor-pointer items-center gap-3 rounded-sm border p-3 " +
                          (method === value
                            ? "border-ember bg-paper"
                            : "border-line")
                        }
                      >
                        <input
                          type="radio"
                          name="fulfillment"
                          value={value}
                          checked={method === value}
                          onChange={() => setMethod(value)}
                          className="accent-ember"
                        />
                        <Icon size={19} className="text-ember" aria-hidden="true" />
                        <span>
                          <span className="block text-sm font-bold">{label}</span>
                          <span className="block text-xs text-stone-600">{note}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {method === "delivery" && (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <Field
                      name="line1"
                      label="Street address"
                      required
                      maxLength={250}
                      autoComplete="address-line1"
                    />
                    <Field
                      name="line2"
                      label="Apartment or landmark (optional)"
                      maxLength={250}
                      autoComplete="address-line2"
                    />
                    <Field
                      name="city"
                      label="City"
                      required
                      maxLength={250}
                      autoComplete="address-level2"
                    />
                    <Field
                      name="state"
                      label="State"
                      required
                      maxLength={250}
                      autoComplete="address-level1"
                    />
                    <Field
                      name="pincode"
                      label="PIN code"
                      required
                      pattern="[1-9][0-9]{5}"
                      inputMode="numeric"
                      autoComplete="postal-code"
                    />
                  </div>
                )}

                <button type="submit" className={primary + " mt-6"} disabled={working}>
                  {working ? "Preparing order…" : "Review order"}
                </button>
              </form>

              {order && (
                <>
                  <h2 className="font-display text-2xl font-semibold">
                    {pending ? "Payment verification" : "Review and pay"}
                  </h2>
                  <p className="mt-2 text-sm text-stone-600">
                    Order {order.orderNumber} · {pickup ? "Self-pickup" : "Delivery"}
                  </p>

                  {pending ? (
                    <>
                      <p className="mt-4 text-sm">
                        If confirmation is delayed, retry verification for this payment.
                      </p>
                      <button
                        type="button"
                        className={primary + " mt-4"}
                        disabled={working}
                        onClick={() => action(() => verify(pending))}
                      >
                        {working ? "Verifying…" : "Verify payment"}
                      </button>
                    </>
                  ) : (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        className={primary}
                        disabled={working || !loaded}
                        onClick={pay}
                      >
                        <ShieldCheck size={18} aria-hidden="true" />
                        {working ? "Processing…" : "Pay " + money(order.totalAmount)}
                      </button>

                      <button
                        type="button"
                        className={secondary}
                        disabled={working}
                        onClick={() => {
                          setPrepared(null);
                          setMessage("");
                        }}
                      >
                        Edit details
                      </button>

                      {scriptError && (
                        <p role="alert" className="w-full text-sm text-ember">
                          Razorpay did not load. Refresh the page and try again.
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            <aside className={panel + " border-t-4 border-t-saffron"}>
              <h2 className="mb-4 font-display text-2xl font-semibold">
                Order summary
              </h2>

              {displayedItems.length > 0 && (
                <ul className="mb-4 space-y-2 border-b border-line pb-4 text-sm">
                  {displayedItems.map((item) => (
                    <li key={item.productId} className="flex justify-between gap-3">
                      <span className="min-w-0 break-words">
                        {item.name} × {item.qty}
                      </span>
                      <span className="shrink-0 tabular-nums">
                        {money(item.lineTotal)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <dt>Product subtotal</dt>
                  <dd className="font-semibold tabular-nums">
                    {subtotal == null ? "Shown at review" : money(subtotal)}
                  </dd>
                </div>

                {gstAmount != null && (
                  <div className="flex justify-between gap-3">
                    <dt>GST ({GST_RATE}%)</dt>
                    <dd className="font-semibold tabular-nums">
                      {money(gstAmount)}
                    </dd>
                  </div>
                )}

                <div className="flex justify-between gap-3">
                  <dt>Delivery</dt>
                  <dd className="text-right">
                    {pickup
                      ? "Free self-pickup"
                      : !order
                        ? "Confirmed at review"
                        : separateDelivery
                          ? "Charged separately"
                          : money(order.shippingCharge)}
                  </dd>
                </div>

                {payable != null && (
                  <div className="flex items-center justify-between gap-3 rounded-lg bg-paper px-4 py-3 font-bold text-ink">
                    <dt>
                      {order
                        ? "Pay online"
                        : pickup
                          ? "Estimated total"
                          : "Estimated equipment total"}
                      {separateDelivery && (
                        <span className="block text-xs font-medium">
                          Equipment only
                        </span>
                      )}
                    </dt>
                    <dd className="shrink-0 text-lg tabular-nums">{money(payable)}</dd>
                  </div>
                )}
              </dl>

              {separateDelivery && (
                <p className="mt-3 text-xs leading-relaxed text-stone-600">
                  We’ll confirm separate courier charges before dispatch.
                </p>
              )}
            </aside>
          </div>
        )}
      </div>
    </>
  );
}