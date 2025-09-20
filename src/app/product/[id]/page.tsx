import { Suspense } from "react";
import Product from "../../components/ProductDetails";

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense fallback={<p className="text-gray-400">Loading categories...</p>}>
      <Product id={id} />
    </Suspense>
  );
}
