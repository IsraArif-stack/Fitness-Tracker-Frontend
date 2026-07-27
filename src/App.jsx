import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Login from "./pages/LoginPage.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Plans from "./pages/Plans.jsx";
import PlanDetails from "./pages/PlanDetails.jsx";
import Progress from "./pages/Progress.jsx";
import Profile from "./pages/Profile.jsx";
import WorkoutLog from "./pages/WorkoutLog.jsx";
import NotFound from "./pages/NotFound.jsx";
import WorkoutHistory from "./pages/WorkoutHistory.jsx";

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

      {/* History */}
      <Route path="/history" element={<WorkoutHistory />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;