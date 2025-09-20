import Image from "next/image";
type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
};

export default async function ProductDetails({ id }: { id: string }) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product: Product = await res.json();
  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow p-6 max-w-xl mx-auto">
        <Image
          src={product.image}
          alt={product.title}
          width={300}
          height={300}
          unoptimized
          className="w-full h-60 object-contain mb-4"
        />
        <h1 className="text-2xl font-bold mb-2 text-black">{product.title}</h1>
        <p className="text-gray-600 mb-3">{product.description}</p>
        <p className="text-xl font-semibold text-green-600">${product.price}</p>
      </div>
    </div>
  );
}
