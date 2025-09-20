import { Suspense } from "react";
import CategoriesList from "../components/CategoriesList";

export default async function CategoriesPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-black">Categories</h1>

      <Suspense
        fallback={<p className="text-gray-400">Loading categories...</p>}
      >
        <CategoriesList />
      </Suspense>
    </div>
  );
}
