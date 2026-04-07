import Link from "next/link";

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-red-500">Dashboard</h1>
      <Link href="/users" className="text-blue-500 underline mt-4 inline-block">
        Go to Users Page
      </Link>
      <p>
        <Link href="/about" className="text-blue-500 underline">
          Go to About
        </Link>
      </p>
    </div>
  );
}
