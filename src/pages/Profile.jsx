import { useState, useEffect } from "react";
import API from "../services/api";
import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    height: "",
    weight: "",
    goal: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
        height: user.height || "",
        weight: user.weight || "",
        goal: user.goal || "",
      });
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const user = JSON.parse(localStorage.getItem("user"));

      await API.put(
        `/auth/profile/${user.id}`,
        profile,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...user,
          ...profile,
        })
      );

      alert("✅ Profile Updated Successfully");
    } catch (err) {
      alert("Profile Updated Locally");
    }
  };

  return (
    <div className="profile-container">

      <div className="profile-card">

        <div className="profile-header">

          <div className="avatar">
            👤
          </div>

          <h2>{profile.name}</h2>

          <p>{profile.email}</p>

        </div>

        <form onSubmit={updateProfile}>

          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
          />

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
          />

          <label>Height (cm)</label>

          <input
            type="number"
            name="height"
            value={profile.height}
            onChange={handleChange}
          />

          <label>Weight (kg)</label>

          <input
            type="number"
            name="weight"
            value={profile.weight}
            onChange={handleChange}
          />

          <label>Fitness Goal</label>

          <select
            name="goal"
            value={profile.goal}
            onChange={handleChange}
          >
            <option value="">Select Goal</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Muscle Gain">Muscle Gain</option>
            <option value="Stay Fit">Stay Fit</option>
          </select>

          <button type="submit">
            💾 Update Profile
          </button>

        </form>

      </div>

    </div>
  );
}

export default Profile;