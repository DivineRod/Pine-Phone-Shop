import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main
      className="bg-white mt-30
      text-center"
    >
      <h1 className="text-5xl fond-bold text-slate-900">Pine Phone Shop</h1>
      <p className="mt-4 text-lg text-slate-600">Choice new Phone here</p>
      <Link
        href="/phones"
        className="mt-8 inline-block rounded-xl bg-slate-900 px-6 py-3 fond-bold text-white text-2xl"
      >
        Phones
      </Link>
    </main>
  );
}
