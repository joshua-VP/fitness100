export default function Plan({ searchParams }) {
  const { category, name } = searchParams || {};

  const workouts = {
    beginner: {
      "starter-strength": ["Bodyweight Squats — 3×10", "Pushups — 3×8", "Dumbbell Rows — 3×12"],
      "easy-tone": ["Glute Bridge — 3×12", "Step-ups — 3×12"],
      "light-fit": ["Walk/Jog — 10 min", "Crunches — 3×10"],
      "simple-shape": ["Bike — 5 min", "Lunges — 3×8"],
      "basic-endurance": ["Jog — 15 min", "Calf Raises — 3×15"],
    },
    weight: {
      "exodus": ["Pulldowns — 20kg × 3", "Pull-ups — 3 sets", "Deadlifts — 80kg × 5", "Barbell Rows — 40kg × 3", "Hammer Curls — 10kg × 3"],
      "titan": ["Bench Press — 60kg × 5", "Incline DB — 3×10", "Dips — 3×8", "Tricep Pushdown — 3×12"],
      "ironcore": ["Squats — 80kg × 5", "Leg Press — 3×10", "Romanian Deadlift — 3×8"],
      "mass-builder": ["Chest Press — 3×10", "Lat Pulldown — 3×10", "Seated Row — 3×12"],
      "power-push": ["Overhead Press — 3×5", "Push-ups — 3×15", "Dumbbell Flyes — 3×12"],
    },
    cardio: {
      "high-energy-jog": ["Jog — 20 min", "Sprint — 30 sec × 6", "Cooldown walk — 5 min"],
      "fat-burner": ["Skipping — 3 min", "Burpees — 3×12", "Jump Rope — 1 min"],
      "hiit-blast": ["Sprint 20s / Rest 10s × 10"],
      "speed-circuit": ["Bike — 15 min", "Row — 5 min", "Jumping Jacks — 3×30"],
      "rhythm-run": ["Run — 10 min", "Walk — 5 min", "Run — 5 min"],
    },
  };

  const list = workouts?.[category]?.[name];

  if (!list) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-xl text-center">
          <h2 className="text-2xl font-bold text-white">Workout Not Found</h2>
          <p className="text-gray-300 mt-2">Please go back and choose a valid plan.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-white mb-6">{name.replace(/-/g, " ").toUpperCase()}</h1>

        <div className="bg-white/5 p-6 rounded-2xl space-y-3">
          {list.map((ex, i) => (
            <div key={i} className="p-4 rounded-xl bg-gray-800 text-gray-100 inner-shadow">
              {ex}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
