import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./WorkoutHistory.css";

function WorkoutHistory() {
  const navigate = useNavigate();
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      let userId = 1;
      const storedUser = localStorage.getItem("user") || localStorage.getItem("userInfo");
      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser);
          userId = parsed.id || parsed._id || parsed.user_id || 1;
        } catch (e) {
          console.error(e);
        }
      }

      const res = await API.get(`/workouts/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setWorkouts(res.data.workouts || []);
    } catch (error) {
      console.log("Error fetching workouts:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteWorkout = async (id) => {
    if (!window.confirm("Are you sure you want to delete this workout entry?")) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/workouts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setWorkouts(workouts.filter((item) => item.id !== id));
    } catch (error) {
      console.error(error);
      alert("Unable to delete workout.");
    }
  };

  if (loading) {
    return (
      <div className="history-page-wrapper" style={{ display: 'grid', placeItems: 'center' }}>
        <p style={{ color: '#64748b', fontWeight: '500' }}>⌛ Loading your workout history...</p>
      </div>
    );
  }

  return (
    <div className="history-page-wrapper">
      <div className="history-container">
        
        {/* Page Header */}
        <div className="history-header">
          <div>
            <h1>💪 Workout History</h1>
            <p>View, track, and manage your past training logs</p>
          </div>
          <button className="btn-primary" onClick={() => navigate("/plans")}>
            + Start New
          </button>
        </div>

        {/* Content Section */}
        {workouts.length === 0 ? (
          <div className="empty-card">
            <div className="empty-icon">🏋️‍♂️</div>
            <h2>No workouts recorded yet</h2>
            <p>Start a new workout plan to build your personal training history!</p>
            <button className="btn-primary" onClick={() => navigate("/plans")}>
              Explore Workout Plans
            </button>
          </div>
        ) : (
          <div className="history-list">
            {workouts.map((item) => (
              <div className="history-card" key={item.id}>
                
                <div className="card-info">
                  <div className="card-title-row">
                    <h2>Workout Plan #{item.plan_id}</h2>
                    <span className={`status-badge ${item.status === 'completed' ? 'completed' : 'in-progress'}`}>
                      {item.status || 'In Progress'}
                    </span>
                  </div>
                  
                  <div className="card-meta">
                    <span>📅 {new Date(item.created_at).toLocaleDateString('en-US', {
                      weekday: 'short',
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}</span>
                    <span>•</span>
                    <span>🕒 {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteWorkout(item.id)}
                >
                  🗑 Delete
                </button>

              </div>
            ))}
          </div>
        )}

        {/* Back Navigation */}
        <div className="back-btn-container">
          <button className="back-btn" onClick={() => navigate("/dashboard")}>
            ← Back to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
}

export default WorkoutHistory;