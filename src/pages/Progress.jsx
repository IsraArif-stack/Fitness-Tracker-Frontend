import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import API from "../services/api";

const Progress = () => {
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    caloriesBurned: 0,
    totalMinutes: 0,
  });

  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, []);

  // Helpers for dynamic calories and duration calculation based on Plan ID
  const getEstimatedCalories = (item) => {
    const dbVal = Number(item.calories || item.calories_burned || 0);
    if (dbVal > 0) return dbVal;

    // Har Plan ID ke hisab se different calories calculate hongi
    const planId = Number(item.plan_id || 1);
    return (planId * 75) + 120; // e.g. Plan 1 = 195, Plan 2 = 270, Plan 3 = 345
  };

  const getEstimatedMinutes = (item) => {
    const dbVal = Number(item.duration || item.duration_minutes || 0);
    if (dbVal > 0) return dbVal;

    // Har Plan ID ke hisab se different duration
    const planId = Number(item.plan_id || 1);
    return (planId * 10) + 15; // e.g. Plan 1 = 25m, Plan 2 = 35m, Plan 3 = 45m
  };

  const fetchProgress = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      let userId = 1;

      const user = JSON.parse(localStorage.getItem("user"));

      if (user) {
        userId = user.id || user._id || user.user_id || 1;
      }

      const res = await API.get(`/workouts/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const workouts = res.data.workouts || [];

      const totalWorkouts = workouts.length;

      // Dynamic calculation based on DB values or Plan ID
      const caloriesBurned = workouts.reduce(
        (sum, item) => sum + getEstimatedCalories(item),
        0
      );

      const totalMinutes = workouts.reduce(
        (sum, item) => sum + getEstimatedMinutes(item),
        0
      );

      setStats({
        totalWorkouts,
        caloriesBurned: totalWorkouts > 0 ? caloriesBurned : 0,
        totalMinutes: totalWorkouts > 0 ? totalMinutes : 0,
      });

      // Prepare Dynamic Chart Data
      const chart = workouts.slice(-7).map((item, index) => ({
        label: item.created_at
          ? new Date(item.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          : `Workout ${index + 1}`,
        value: getEstimatedCalories(item),
      }));

      setChartData(chart);

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "#f4f6f9",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
          color: "#222",
        }}
      >
        📈 Fitness Progress
      </h1>

      {loading ? (
        <h2 style={{ textAlign: "center" }}>Loading...</h2>
      ) : (
        <>
          {/* Stats Cards */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
              gap: "20px",
              marginBottom: "40px",
            }}
          >
            {/* Total Workouts */}

            <div
              style={{
                background: "#fff",
                borderRadius: "15px",
                padding: "25px",
                boxShadow: "0 5px 15px rgba(0,0,0,.12)",
                textAlign: "center",
              }}
            >
              <h2>💪</h2>

              <h3>Total Workouts</h3>

              <h1
                style={{
                  color: "#ff3b30",
                }}
              >
                {stats.totalWorkouts}
              </h1>
            </div>

            {/* Calories */}

            <div
              style={{
                background: "#fff",
                borderRadius: "15px",
                padding: "25px",
                boxShadow: "0 5px 15px rgba(0,0,0,.12)",
                textAlign: "center",
              }}
            >
              <h2>🔥</h2>

              <h3>Calories Burned</h3>

              <h1
                style={{
                  color: "#ff3b30",
                }}
              >
                {stats.caloriesBurned}
              </h1>
            </div>

            {/* Minutes */}

            <div
              style={{
                background: "#fff",
                borderRadius: "15px",
                padding: "25px",
                boxShadow: "0 5px 15px rgba(0,0,0,.12)",
                textAlign: "center",
              }}
            >
              <h2>⏱</h2>

              <h3>Total Minutes</h3>

              <h1
                style={{
                  color: "#ff3b30",
                }}
              >
                {stats.totalMinutes}
              </h1>
            </div>
          </div>

          {/* Chart */}

          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 5px 15px rgba(0,0,0,.12)",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",
              }}
            >
              📈 Weekly Workout Activity
            </h2>

            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="label" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#ff3b30"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
};

export default Progress;