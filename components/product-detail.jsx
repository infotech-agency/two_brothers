// "use client";
// import { Minus, Plus } from "lucide-react";
// import Link from "next/link";
// import { useState } from "react";
// import { useResource } from "@/lib/use-resource";
// import { money, query } from "@/lib/api";
// import { AddToCart } from "./catalog";
// import { Photo, State, container, panel, secondary } from "./ui";

// export function ProductDetail({ slug }) {
//   const result = useResource("products/" + encodeURIComponent(slug));
//   return (
//     <div className={container + " py-8"}>
//       <Link
//         href="/shop"
//         className="mb-5 inline-block text-sm font-bold text-ember"
//       >
//         All equipment
//       </Link>
//       <State {...result}>
//         {result.data && <Product product={result.data} />}
//       </State>
//     </div>
//   );
// }

// function Product({ product }) {
//   const [selected, setSelected] = useState(0);
//   const [qty, setQty] = useState(1);
//   const images = product.images || [];
//   const specifications = [
//     ["Item code", product.itemCode],
//     ["Dimensions", product.dimensions],
//     ["Material", product.material],
//     ["Capacity", product.capacity],
//     ["Power", product.power],
//     ...(product.specifications || []).map((spec) => [spec.key, spec.value]),
//   ].filter(([, value]) => value);
//   return (
//     <>
//       <div className="store-enter grid gap-7 md:grid-cols-2">
//         <div>
//           <Photo
//             src={images[selected]?.url}
//             alt={product.name}
//             className="aspect-[5/4] w-full rounded-sm border border-line bg-paper object-contain"
//           />
//           {images.length > 1 && (
//             <div className="mt-3 flex flex-wrap gap-2">
//               {images.map((image, index) => (
//                 <button
//                   type="button"
//                   aria-label={"Show photo " + (index + 1)}
//                   aria-pressed={index === selected}
//                   key={image.public_id || index}
//                   className={
//                     "rounded-sm border p-1 " +
//                     (index === selected ? "border-ember" : "border-line")
//                   }
//                   onClick={() => setSelected(index)}
//                 >
//                   <Photo
//                     src={image.url}
//                     alt=""
//                     className="h-14 w-14 rounded object-contain"
//                   />
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//         <div className={panel}>
//           {product.category?.name && (
//             <Link
//               className="text-sm font-bold text-ember"
//               href={
//                 "/shop?" +
//                 query({
//                   category: product.category.slug || product.category._id,
//                 })
//               }
//             >
//               {product.category.name}
//             </Link>
//           )}
//           <h1 className="mt-2 break-words font-display text-4xl font-semibold tracking-tight sm:text-5xl">
//             {product.name}
//           </h1>
//           <p className="my-5 border-y border-line bg-paper px-4 py-3 text-2xl font-extrabold">
//             {product.price > 0 ? money(product.price) : "Price unavailable"}
//           </p>
//           <p className="whitespace-pre-line text-stone-600">
//             {product.description}
//           </p>
//           {product.price > 0 && product.stock > 0 && (
//             <div className="my-5 text-sm font-bold">
//               <p id="quantity-label">Quantity</p>
//               <div
//                 role="group"
//                 aria-labelledby="quantity-label"
//                 className="mt-2 inline-flex items-center overflow-hidden rounded-lg border border-line"
//               >
//                 <button
//                   type="button"
//                   aria-label="Decrease quantity"
//                   disabled={qty <= 1}
//                   onClick={() => setQty((value) => Math.max(1, value - 1))}
//                   className="quantity-step"
//                 >
//                   <Minus size={17} />
//                 </button>
//                 <output
//                   aria-live="polite"
//                   className="grid min-w-12 place-items-center tabular-nums"
//                 >
//                   {qty}
//                 </output>
//                 <button
//                   type="button"
//                   aria-label="Increase quantity"
//                   disabled={qty >= product.stock}
//                   onClick={() =>
//                     setQty((value) => Math.min(product.stock, value + 1))
//                   }
//                   className="quantity-step"
//                 >
//                   <Plus size={17} />
//                 </button>
//               </div>
//             </div>
//           )}
//           <div className="mt-5 grid gap-3 sm:grid-cols-2">
//             <AddToCart product={product} qty={qty} />
//             {product.price > 0 && product.stock > 0 && (
//               <Link
//                 href={"/checkout?" + query({ product: product._id, qty })}
//                 className={secondary + " self-start text-sm"}
//               >
//                 Buy now
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>
//       {!!specifications.length && (
//         <div className={panel + " mt-7"}>
//           <h2 className="mb-4 font-display text-2xl font-semibold">
//             Specifications
//           </h2>
//           <dl className="divide-y divide-line">
//             {specifications.map(([key, value], index) => (
//               <div
//                 key={index}
//                 className="grid grid-cols-[1fr_2fr] gap-4 py-3 text-sm"
//               >
//                 <dt className="font-bold">{key}</dt>
//                 <dd className="break-words text-stone-600">{value}</dd>
//               </div>
//             ))}
//           </dl>
//         </div>
//       )}
//     </>
//   );
// }

"use client";
import { Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useResource } from "@/lib/use-resource";
import { money, query } from "@/lib/api";
import { AddToCart } from "./catalog";
import { Photo, State, container, panel, secondary } from "./ui";

export function ProductDetail({ slug }) {
  const result = useResource("products/" + encodeURIComponent(slug));
  return (
    <div className={container + " py-8"}>
      <Link
        href="/shop"
        className="mb-5 inline-block text-sm font-bold text-ember"
      >
        All equipment
      </Link>
      <State {...result}>
        {result.data && <Product product={result.data} />}
      </State>
    </div>
  );
}

function Product({ product }) {
  const [selected, setSelected] = useState(0);
  const [qty, setQty] = useState(1);
  const images = product.images || [];
  const specifications = [
    ["Item code", product.itemCode],
    ["Dimensions", product.dimensions],
    ["Material", product.material],
    ["Capacity", product.capacity],
    ["Power", product.power],
    ...(product.specifications || []).map((spec) => [spec.key, spec.value]),
  ].filter(([, value]) => value);
  return (
    <>
      <div className="store-enter grid gap-7 md:grid-cols-2">
        <div>
          <Photo
            src={images[selected]?.url}
            alt={product.name}
            className="aspect-[5/4] w-full rounded-sm border border-line bg-paper object-contain"
          />
          {images.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {images.map((image, index) => (
                <button
                  type="button"
                  aria-label={"Show photo " + (index + 1)}
                  aria-pressed={index === selected}
                  key={image.public_id || index}
                  className={
                    "rounded-sm border p-1 " +
                    (index === selected ? "border-ember" : "border-line")
                  }
                  onClick={() => setSelected(index)}
                >
                  <Photo
                    src={image.url}
                    alt=""
                    className="h-14 w-14 rounded object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={panel}>
          {product.category?.name && (
            <Link
              className="text-sm font-bold text-ember"
              href={
                "/shop?" +
                query({
                  category: product.category.slug || product.category._id,
                })
              }
            >
              {product.category.name}
            </Link>
          )}
          <h1 className="mt-2 break-words font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {product.name}
          </h1>
          <div className="my-5 border-y border-line bg-paper px-4 py-3">
            <p className="text-2xl font-extrabold">
              {product.price > 0 ? money(product.price) : "Price unavailable"}
            </p>
            {product.price > 0 && (
              <p className="mt-1 text-xs font-semibold text-stone-500">
                Price + 18% GST”
              </p>
            )}
          </div>
          <p className="whitespace-pre-line text-stone-600">
            {product.description}
          </p>
          {product.price > 0 && product.stock > 0 && (
            <div className="my-5 text-sm font-bold">
              <p id="quantity-label">Quantity</p>
              <div
                role="group"
                aria-labelledby="quantity-label"
                className="mt-2 inline-flex items-center overflow-hidden rounded-lg border border-line"
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={qty <= 1}
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  className="quantity-step"
                >
                  <Minus size={17} />
                </button>
                <output
                  aria-live="polite"
                  className="grid min-w-12 place-items-center tabular-nums"
                >
                  {qty}
                </output>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={qty >= product.stock}
                  onClick={() =>
                    setQty((value) => Math.min(product.stock, value + 1))
                  }
                  className="quantity-step"
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>
          )}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <AddToCart product={product} qty={qty} />
            {product.price > 0 && product.stock > 0 && (
              <Link
                href={"/checkout?" + query({ product: product._id, qty })}
                className={secondary + " self-start text-sm"}
              >
                Buy now
              </Link>
            )}
          </div>
        </div>
      </div>
      {!!specifications.length && (
        <div className={panel + " mt-7"}>
          <h2 className="mb-4 font-display text-2xl font-semibold">
            Specifications
          </h2>
          <dl className="divide-y divide-line">
            {specifications.map(([key, value], index) => (
              <div
                key={index}
                className="grid grid-cols-[1fr_2fr] gap-4 py-3 text-sm"
              >
                <dt className="font-bold">{key}</dt>
                <dd className="break-words text-stone-600">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </>
  );
}
