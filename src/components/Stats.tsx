import type { Workout } from "../types/workout";

interface Props {
  workouts: Workout[];
}

export default function Stats({ workouts }: Props) {
  const totalDistance = workouts.reduce(
    (sum, workout) => sum + workout.distance,
    0,
  );

  const totalWorkouts = workouts.length;

  const averagePace =
    workouts.length > 0
      ? workouts.reduce(
          (sum, workout) => sum + workout.duration / workout.distance,
          0,
        ) / workouts.length
      : 0;

  const avgMinutes = Math.floor(averagePace);

  const avgSeconds = Math.round((averagePace - avgMinutes) * 60);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded-2xl shadow-md">
        <p className="text-gray-500">Total km</p>

        <h2 className="text-3xl font-bold">{totalDistance}</h2>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-md">
        <p className="text-gray-500">Entrenamientos</p>

        <h2 className="text-3xl font-bold">{totalWorkouts}</h2>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-md">
        <p className="text-gray-500">Ritmo medio</p>

        <h2 className="text-3xl font-bold">
          {workouts.length > 0
            ? `${avgMinutes}:${avgSeconds.toString().padStart(2, "0")}`
            : "--"}
        </h2>
      </div>
    </div>
  );
}
