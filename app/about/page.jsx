import Image from "next/image";

export default function About() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Image src="/texture.png" alt="texture" fill className="object-cover opacity-18 blur-sm" priority />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-900/30 to-black"></div>

      <div className="relative max-w-4xl mx-auto px-6 py-20 text-gray-100">
        <h1 className="text-4xl font-extrabold mb-4">About Fitness100</h1>

        <p className="text-gray-300 mb-6">
          Founded in 2015, Fitness100 began as a small training studio with a mission to bring expert fitness coaching to the community.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white/5 p-5 rounded-xl">
            <h3 className="font-semibold">What we do</h3>
            <p className="text-gray-300 mt-2">Group classes, personal training, nutrition counseling and performance programs.</p>
          </div>

          <div className="bg-white/5 p-5 rounded-xl">
            <h3 className="font-semibold">Locations</h3>
            <p className="text-gray-300 mt-2">We operate in 6 locations across the city and plan to expand regionally.</p>
          </div>
        </div>

        <div className="bg-white/5 p-6 rounded-xl">
          <h3 className="font-semibold">Charity & Community</h3>
          <p className="text-gray-300 mt-2">
            Fitness100 runs free weekend training for underprivileged youth and partners with local shelters for wellness drives.
          </p>
        </div>
      </div>
    </div>
  );
}
