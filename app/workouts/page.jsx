import Link from "next/link";

export default function WorkoutsIndex() {
  return (
    <div className="min-h-screen bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-white mb-6">Workouts</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/workouts/beginner" className="p-5 bg-white/5 rounded-xl">Beginner</Link>
          <Link href="/workouts/weight" className="p-5 bg-white/5 rounded-xl">Weight</Link>
          <Link href="/workouts/cardio" className="p-5 bg-white/5 rounded-xl">Cardio</Link>
        </div>
      </div>
    </div>
  );
}
