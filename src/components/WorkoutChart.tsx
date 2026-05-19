import type { Workout } from "../types/workout";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  workouts: Workout[];
}

export default function WorkoutChart({ workouts }: Props) {
  const data = workouts.map((workout) => ({
    date: workout.date,
    distance: workout.distance,
  }));

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
      <h2 className="text-2xl font-semibold mb-4">Evolución de kilómetros</h2>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip />

            <Line type="monotone" dataKey="distance" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
