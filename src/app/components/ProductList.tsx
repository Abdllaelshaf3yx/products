import Image from "next/image";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

export default async function ProductsList() {
  const res = await fetch(
    `https://fakestoreapi.com/products/category/electronics`
  );
  const products: Product[] = await res.json();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((p) => (
        <div
          key={p.id}
          className="bg-white rounded-lg shadow p-4 hover:shadow-lg"
        >
          <Image
            src={p.image}
            alt={p.title}
            width={200}
            height={200}
            unoptimized
            className="w-full h-40 object-contain mb-3"
          />
          <h2 className="text-lg font-semibold line-clamp-1 text-black">
            {p.title}
          </h2>
          <p className="text-gray-600">${p.price}</p>
        </div>
      ))}
    </div>
  );
}
