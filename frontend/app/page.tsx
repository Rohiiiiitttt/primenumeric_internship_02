import Link from "next/link";

export default function HomePage() {
  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold mb-4">
        PrimeNumerics Frontend
      </h1>

      <p className="text-gray-600 mb-6">
        This is the home page of the PrimeNumerics Full-Stack application.
      </p>

      <Link
        href="/dashboard"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md"
      >
        Go to Dashboard
      </Link>
    </main>
  );
}
