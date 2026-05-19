import type { Workout } from "../types/workout";

interface Props {
  workouts: Workout[];

  onDeleteWorkout: (id: number) => void;
}

function calculatePace(distance: number, duration: number) {
  const pace = duration / distance;

  const minutes = Math.floor(pace);

  const seconds = Math.round((pace - minutes) * 60);

  return `${minutes}:${seconds.toString().padStart(2, "0")} min/km`;
}

export default function WorkoutList({ workouts, onDeleteWorkout }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Entrenamientos</h2>

      <div className="space-y-4">
        {workouts.map((workout) => (
          <div key={workout.id} className="bg-white p-4 rounded-2xl shadow-md">
            <p className="text-lg font-semibold">{workout.distance} km</p>

            <p className="text-gray-600">{workout.duration} minutos</p>

            <p className="text-blue-600 font-semibold">
              {calculatePace(workout.distance, workout.duration)}
            </p>

            <p className="text-sm text-gray-400 mt-2">{workout.date}</p>
            <button
              onClick={() => onDeleteWorkout(workout.id)}
              className="mt-3 text-red-500 hover:text-red-700"
            >
              🗑 Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
