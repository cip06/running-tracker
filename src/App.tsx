import { useEffect, useState } from "react";

import Header from "./components/Header";
import WorkoutForm from "./components/WorkoutForm";
import WorkoutList from "./components/WorkoutList";
import Stats from "./components/Stats";
import WorkoutChart from "./components/WorkoutChart";
import Goal from "./components/Goal";

import type { Workout } from "./types/workout";

function App() {
  const [workouts, setWorkouts] = useState<Workout[]>(() => {
    const savedWorkouts = localStorage.getItem("workouts");

    return savedWorkouts ? JSON.parse(savedWorkouts) : [];
  });

  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (distance: number, duration: number) => {
    const newWorkout: Workout = {
      id: Date.now(),
      distance,
      duration,
      date: new Date().toLocaleDateString(),
    };

    setWorkouts([...workouts, newWorkout]);
  };
  const deleteWorkout = (id: number) => {
    setWorkouts(workouts.filter((workout) => workout.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto p-6">
        <Header />
        <Stats workouts={workouts} />
        <Goal workouts={workouts} />
        <WorkoutChart workouts={workouts} />

        <WorkoutForm onAddWorkout={addWorkout} />

        <WorkoutList workouts={workouts} onDeleteWorkout={deleteWorkout} />
      </div>
    </div>
  );
}

export default App;
