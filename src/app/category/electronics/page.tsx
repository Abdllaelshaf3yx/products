import { Suspense } from "react";
import ProductsList from "../../components/ProductList";

export default async function page() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 capitalize text-black">
        Category: Electronics
      </h1>
      <Suspense fallback={<p className="text-gray-400">Loading products...</p>}>
        <ProductsList />
      </Suspense>
    </div>
  );
}
