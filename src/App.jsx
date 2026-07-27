import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Plans from "./pages/Plans";
import PlanDetails from "./pages/PlanDetails";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";
import WorkoutLog from "./pages/WorkoutLog";
import NotFound from "./pages/NotFound";
import WorkoutHistory from "./pages/WorkoutHistory";

function App() {
  return (
    <Routes>

      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Workout Plans */}
      <Route path="/plans" element={<Plans />} />
      <Route path="/plans/:id" element={<PlanDetails />} />

      {/* Workout Log */}
      <Route path="/workout-log" element={<WorkoutLog />} />

      {/* Progress */}
      <Route path="/progress" element={<Progress />} />

      {/* Profile */}
      <Route path="/profile" element={<Profile />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
      <Route path="/history" element={<WorkoutHistory />} />

    </Routes>
  );
}

export default App;