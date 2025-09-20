"use client";

export default function GlobalError({ error }: { error: Error }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <p className="text-red-600 text-lg">{error.message}</p>
    </div>
  );
}
