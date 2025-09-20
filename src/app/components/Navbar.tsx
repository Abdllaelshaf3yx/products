"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-6 p-4 bg-gray-900 text-white">
      <Link
        href="/"
        className={
          pathname === "/" ? "text-blue-400 font-bold" : "hover:text-blue-300"
        }
      >
        Home
      </Link>

      <Link
        href="/products"
        className={
          pathname.startsWith("/product")
            ? "text-blue-400 font-bold"
            : "hover:text-blue-300"
        }
      >
        Products
      </Link>

      <Link
        href="/category"
        className={
          pathname.startsWith("/category")
            ? "text-blue-400 font-bold"
            : "hover:text-blue-300"
        }
      >
        Categories
      </Link>
      <Link
        href="/cart"
        className={
          pathname.startsWith("/category")
            ? "text-blue-400 font-bold"
            : "hover:text-blue-300"
        }
      >
        Cart
      </Link>
    </nav>
  );
}
