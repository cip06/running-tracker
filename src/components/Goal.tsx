import type { Workout } from "../types/workout";

interface Props {
  workouts: Workout[];
}

export default function Goal({ workouts }: Props) {
  const weeklyGoal = 30;

  const totalDistance = workouts.reduce(
    (sum, workout) => sum + workout.distance,
    0,
  );

  const progress = Math.min((totalDistance / weeklyGoal) * 100, 100);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
      <div className="flex justify-between mb-2">
        <h2 className="text-2xl font-semibold">Objetivo semanal</h2>

        <span className="font-bold">
          {totalDistance}/{weeklyGoal} km
        </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-4">
        <div
          className="bg-green-500 h-4 rounded-full"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}
