import Link from "next/link";

export default function CategoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Category Layout</h1>
      <nav className="mb-6 flex gap-4">
        <Link href="/category" className="text-blue-600 hover:underline">
          All Categories
        </Link>
        <Link
          href="/category/electronics"
          className="text-blue-600 hover:underline"
        >
          Electronics
        </Link>
      </nav>
      <div className="bg-gray-50 p-4 rounded-lg shadow">{children}</div>
    </div>
  );
}
