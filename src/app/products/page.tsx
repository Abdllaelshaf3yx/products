import ProductsDetails from "../components/ProductsDetails";
import { Suspense } from "react";

export const revalidate = 60;

export default async function ProductsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Products</h1>
      <Suspense
        fallback={<p className="text-gray-400">Loading categories...</p>}
      >
        <ProductsDetails />
      </Suspense>
    </div>
  );
}
