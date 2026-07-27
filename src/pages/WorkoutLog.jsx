import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./WorkoutLog.css";

function WorkoutLog() {
  const navigate = useNavigate();

  const exerciseData = {
    1: [
      { id: 1, name: "Push Ups", calories: 8 },
      { id: 2, name: "Squats", calories: 7 },
      { id: 3, name: "Plank", calories: 5 },
      { id: 4, name: "Lunges", calories: 7 },
    ],
    2: [
      { id: 5, name: "Bench Press", calories: 10 },
      { id: 6, name: "Deadlift", calories: 12 },
      { id: 7, name: "Pull Ups", calories: 9 },
    ],
    3: [
      { id: 8, name: "Barbell Squat", calories: 13 },
      { id: 9, name: "Military Press", calories: 9 },
      { id: 10, name: "Romanian Deadlift", calories: 12 },
    ],
  };

  const [form, setForm] = useState({
    planId: "",
    exerciseId: "",
    duration: "",
    calories: 0,
    workout_date: "",
  });

  const [exerciseList, setExerciseList] = useState([]);

  useEffect(() => {
    if (form.planId) {
      setExerciseList(exerciseData[form.planId] || []);
      setForm((prev) => ({
        ...prev,
        exerciseId: "",
        calories: 0,
      }));
    }
  }, [form.planId]);

  useEffect(() => {
    if (form.exerciseId && form.duration) {
      const exercise = exerciseList.find(
        (e) => e.id === Number(form.exerciseId)
      );

      if (exercise) {
        setForm((prev) => ({
          ...prev,
          calories: exercise.calories * Number(prev.duration),
        }));
      }
    }
  }, [form.exerciseId, form.duration, exerciseList]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveWorkout = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const data = {
        userId: 1,
        planId: Number(form.planId),
        exercises: [
          {
            exerciseId: Number(form.exerciseId),
            duration: Number(form.duration),
            calories: Number(form.calories),
          },
        ],
        date: form.workout_date,
      };

      const res = await API.post("/workouts", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert(res.data.message);

      navigate("/history");
    } catch (error) {
      console.log(error.response?.data);

      alert(
        error.response?.data?.message ||
          "Unable to save workout."
      );
    }
  };

  return (
    <div className="workout-container">
      <div className="workout-card">

        <h1 className="workout-title">💪 Add Workout</h1>

        <form className="workout-form" onSubmit={saveWorkout}>

          <label>🏋️ Workout Plan</label>

          <select
            name="planId"
            value={form.planId}
            onChange={handleChange}
            required
          >
            <option value="">Select Workout Plan</option>
            <option value="1">Beginner Fitness Plan</option>
            <option value="2">Intermediate Strength Plan</option>
            <option value="3">Advanced Muscle Building</option>
          </select>

          <label>🏃 Exercise</label>

          <select
            name="exerciseId"
            value={form.exerciseId}
            onChange={handleChange}
            required
          >
            <option value="">Select Exercise</option>

            {exerciseList.map((exercise) => (
              <option key={exercise.id} value={exercise.id}>
                {exercise.name}
              </option>
            ))}
          </select>

          <label>⏱ Duration (Minutes)</label>

          <input
            type="number"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            placeholder="Enter Duration"
            required
          />

          <label>🔥 Calories Burned</label>

          <div className="calorie-box">
            {form.calories} Calories
          </div>

          <label>📅 Workout Date</label>

          <input
            type="date"
            name="workout_date"
            value={form.workout_date}
            onChange={handleChange}
            required
          />

          <button type="submit" className="workout-btn">
            💾 Save Workout
          </button>

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Dashboard
          </button>

        </form>
      </div>
    </div>
  );
}

export default WorkoutLog;