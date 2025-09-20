export default function Home() {
  return (
    <div className="p-10 min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-white">
        Welcome to FakeStore 🛒
      </h1>

      <p className="text-lg text-gray-300 leading-relaxed mb-6">
        FakeStore is your one-stop shop for demo products where you can browse,
        explore, and test different categories of items. This app is powered by
        the <span className="font-semibold text-white">Fake Store API</span>,
        making it perfect for practicing frontend development, experimenting
        with Next.js features, and learning modern UI/UX design.
      </p>

      <p className="text-lg text-gray-300 leading-relaxed mb-6">
        Browse our wide collection of categories, from{" "}
        <span className="italic text-white">electronics</span> to{" "}
        <span className="italic text-white">fashion</span>, and dive deeper into
        individual product details. You can also explore how routing, dynamic
        pages, and loading states work in Next.js 14.
      </p>

      <p className="text-lg text-gray-300 leading-relaxed">
        This project is built with{" "}
        <span className="font-semibold text-white">Next.js</span>, styled using{" "}
        <span className="font-semibold text-white">Tailwind CSS</span>, and
        demonstrates how to fetch and render data using modern web development
        techniques. 🚀
      </p>
    </div>
  );
}
