import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          background: "#111827",
          color: "white",
          padding: "18px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>🏋️ FitTrack Pro</h2>

        <button
          onClick={logout}
          style={{
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "10px 22px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </nav>

      {/* Welcome */}
      <div style={{ padding: "35px" }}>
        <h1
          style={{
            color: "#111827",
            marginBottom: "10px",
          }}
        >
          👋 Welcome Back
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "18px",
          }}
        >
          Manage your fitness journey from one place.
        </p>
      </div>

      {/* Dashboard Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: "20px",
          padding: "0 35px",
        }}
      >
        {/* Workout Plans */}

        <div style={cardStyle}>
          <h2>🏋️ Workout Plans</h2>

          <p>Browse all available workout plans.</p>

          <Link to="/plans">
            <button style={btnStyle}>Open Plans</button>
          </Link>
        </div>

        {/* Progress */}

        <div style={cardStyle}>
          <h2>📈 Progress</h2>

          <p>View your fitness progress.</p>

          <Link to="/progress">
            <button style={btnStyle}>View Progress</button>
          </Link>
        </div>

        {/* Profile */}

        <div style={cardStyle}>
          <h2>👤 Profile</h2>

          <p>Update your profile information.</p>

          <Link to="/profile">
            <button style={btnStyle}>Profile</button>
          </Link>
        </div>
      </div>

      {/* Add Workout */}

      <div
        style={{
          padding: "35px",
          textAlign: "center",
        }}
      >
        <Link to="/workout-log">
          <button
            style={{
              background: "#22c55e",
              color: "white",
              border: "none",
              padding: "15px 35px",
              fontSize: "17px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ➕ Add Workout
          </button>
        </Link>
      </div>

      {/* Today's Workout */}

      <div
        style={{
          background: "white",
          margin: "0 35px 40px",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 5px 15px rgba(0,0,0,.1)",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
          }}
        >
          📅 Today's Workout
        </h2>

        <ul
          style={{
            lineHeight: "2.2",
            color: "#555",
          }}
        >
          <li>🏋️ Chest Workout</li>
          <li>🏃 Cardio - 20 Minutes</li>
          <li>💪 Push-ups - 3 Sets</li>
          <li>🔥 Burn Goal - 500 Calories</li>
        </ul>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#ffffff",
  padding: "25px",
  borderRadius: "12px",
  textAlign: "center",
  boxShadow: "0 5px 15px rgba(0,0,0,.1)",
};

const btnStyle = {
  marginTop: "15px",
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Dashboard;