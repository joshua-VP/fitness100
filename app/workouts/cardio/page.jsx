import Image from "next/image";
import Link from "next/link";

export default function Cardio() {
  const plans = [
    "high-energy-jog",
    "fat-burner",
    "hiit-blast",
    "speed-circuit",
    "rhythm-run",
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Image src="/hero.jpg" alt="hero" fill className="object-cover brightness-50" priority />
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative max-w-5xl mx-auto px-6 py-20 text-white">
        <h1 className="text-4xl font-extrabold mb-6">Cardio Programs</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((p) => (
            <Link key={p} href={`/workouts/plan?category=cardio&name=${p}`}
              className="p-6 bg-white/5 rounded-2xl hover:bg-white/8 transition transform hover:scale-[1.02]">
              <h3 className="text-xl font-semibold">{p.replace(/-/g, " ").toUpperCase()}</h3>
              <p className="text-gray-300 mt-2">Cardio session: {p.replace(/-/g, " ")}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
