import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>GlobeTrotter | Explore the World</title>
      </Head>

      <section className="text-center py-20">
        <h1 className="text-5xl font-bold text-blue-600 mb-4">
          Explore the World with GlobeTrotter 🌍
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Discover dream destinations powered by AI — find places that match
          your vibe and mood.
        </p>

        <Link
          href="/search"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700"
        >
          Start Exploring
        </Link>

        <div className="mt-10 flex justify-center">
          <Image
            src="/images/hero.jpg"
            alt="Travel"
            width={800}
            height={400}
            className="rounded-2xl shadow-md"
          />
        </div>
      </section>
    </>
  );
}
