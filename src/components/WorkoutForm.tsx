import { useState } from "react";

interface Props {
  onAddWorkout: (distance: number, duration: number) => void;
}

export default function WorkoutForm({ onAddWorkout }: Props) {
  const [distance, setDistance] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onAddWorkout(Number(distance), Number(duration));

    setDistance("");
    setDuration("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-md mb-6"
    >
      <h2 className="text-2xl font-semibold mb-4">Nuevo entrenamiento</h2>

      <div className="mb-4">
        <input
          type="number"
          placeholder="Distancia (km)"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div className="mb-4">
        <input
          type="number"
          placeholder="Duración (min)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700"
      >
        Guardar entrenamiento
      </button>
    </form>
  );
}
