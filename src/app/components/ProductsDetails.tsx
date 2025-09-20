import Image from "next/image";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

export default async function ProductsDetails() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products: Product[] = await res.json();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((p) => (
        <Link key={p.id} href={`/product/${p.id}`}>
          <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg">
            <Image
              src={p.image}
              alt={p.title}
              width={200}
              height={200}
              className="w-full h-40 object-contain mb-3"
            />
            <h2 className="text-lg font-bold line-clamp-1 text-black">
              {p.title}
            </h2>
            <p className="text-center text-gray-600">${p.price}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
