export default async function CategoriesList() {
  const res = await fetch("https://fakestoreapi.com/products/categories");
  const categories: string[] = await res.json();

  return (
    <ul className="space-y-3">
      {categories.map((c) => (
        <li key={c}>
          <h1 className="text-black">{c}</h1>
        </li>
      ))}
    </ul>
  );
}
