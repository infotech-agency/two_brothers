import { Suspense } from "react";
import { Shop } from "@/components/shop";

export const metadata = { title: "Shop equipment" };

export default function Page() {
  return (
    <Suspense
      fallback={
        <p className="p-8" role="status">
          Loading products…
        </p>
      }
    >
      <Shop />
    </Suspense>
  );
}
