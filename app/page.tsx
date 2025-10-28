import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center p-8">
      <h1 className="text-4xl font-bold mb-4">🌍 Mój Travel Vlog</h1>
      <p className="text-lg mb-8 text-gray-600">
        Odkrywaj świat razem ze mną! Zajrzyj do mojej galerii z Amsterdamu.
      </p>
      <Link
        href="/amsterdam"
        className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
      >
        Zobacz Amsterdam →
      </Link>
    </main>
  );
}
