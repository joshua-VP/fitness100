import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* texture image faint and blurred */}
      <Image
        src="/texture.png"
        alt="texture"
        fill
        className="object-cover opacity-20 blur-sm"
        priority
      />

      {/* dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-900/40 to-black"></div>

      <div className="relative max-w-6xl mx-auto px-6 py-16 text-gray-100">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold">
            Fitness100 — Premium Gym Memberships
          </h1>
          <p className="mt-3 text-gray-300 max-w-2xl mx-auto">
            Choose a plan that fits your goals. Access trainers, classes, and premium facilities.
          </p>
        </header>

        {/* Membership plans */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 glass rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold gradient-text">Starter</h3>
            <p className="mt-2 text-gray-300">Monthly · Access to gym + group classes</p>
            <div className="mt-4 text-2xl font-bold">₹999 / mo</div>
            <Link href="/contact" className="inline-block mt-4 px-4 py-2 bg-red-600 rounded-lg">Join</Link>
          </div>

          <div className="p-6 glass rounded-2xl shadow-2xl border border-red-700">
            <h3 className="text-xl font-semibold gradient-text">Pro</h3>
            <p className="mt-2 text-gray-300">Monthly · Personal training sessions included</p>
            <div className="mt-4 text-2xl font-bold">₹2499 / mo</div>
            <Link href="/contact" className="inline-block mt-4 px-4 py-2 bg-red-600 rounded-lg">Join</Link>
          </div>

          <div className="p-6 glass rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold gradient-text">Elite</h3>
            <p className="mt-2 text-gray-300">Yearly · All-access + nutrition coaching</p>
            <div className="mt-4 text-2xl font-bold">₹19999 / yr</div>
            <Link href="/contact" className="inline-block mt-4 px-4 py-2 bg-red-600 rounded-lg">Join</Link>
          </div>
        </section>

        {/* Gear & supplements */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Workout Gear & Supplements</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-white/5 rounded-xl">
              <h4 className="font-semibold">Resistance Bands</h4>
              <p className="text-gray-300 mt-2">Portable, great for warm-ups and mobility.</p>
            </div>

            <div className="p-5 bg-white/5 rounded-xl">
              <h4 className="font-semibold">Protein Powder</h4>
              <p className="text-gray-300 mt-2">Whey isolate for post-workout recovery.</p>
            </div>

            <div className="p-5 bg-white/5 rounded-xl">
              <h4 className="font-semibold">Weightlifting Gloves</h4>
              <p className="text-gray-300 mt-2">Protect your palms and improve grip.</p>
            </div>
          </div>
        </section>

        {/* Advertisements / Promotions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Promotions</h2>
          <div className="p-6 bg-red-900/20 rounded-xl border border-red-700">
            <h4 className="font-semibold">Summer Shred - 20% off Pro Plan</h4>
            <p className="text-gray-300 mt-2">Get ready for the season with our limited time offer.</p>
          </div>
        </section>

      </div>
    </div>
  );
}
