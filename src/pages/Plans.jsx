import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Plans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await API.get("/plans");

      console.log(res.data);

      setPlans(res.data.plans || []);

    } catch (error) {
      console.log("Plans Error:", error);
    } finally {
      setLoading(false);
    }
  };


  if (loading) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px",
          fontSize: "25px",
        }}
      >
        Loading Workout Plans...
      </div>
    );
  }


  return (
    <div
      style={{
        padding: "40px",
        background: "#f5f5f5",
        minHeight: "100vh",
      }}
    >

      <h1
        style={{
          textAlign: "center",
          marginBottom: "35px",
          fontSize: "40px",
        }}
      >
        🏋️ Workout Plans
      </h1>


      {plans.length === 0 ? (
        <h2 style={{ textAlign: "center" }}>
          No Workout Plans Available
        </h2>
      ) : (

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(300px,1fr))",
            gap: "25px",
          }}
        >

          {plans.map((plan) => (

            <div
              key={plan.id}
              style={{
                background: "white",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >

              <img
                src={plan.image}
                alt={plan.title}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                }}
              />


              <div
                style={{
                  padding: "20px",
                }}
              >

                <h2>
                  {plan.title}
                </h2>


                <p>
                  <b>Level:</b> {plan.level}
                </p>


                <p>
                  <b>Duration:</b>{" "}
                  {plan.duration || "4 Weeks"}
                </p>


                <p>
                  {plan.description}
                </p>


                <Link to={`/plans/${plan.id}`}>
                  <button
                    style={{
                      width: "100%",
                      marginTop: "15px",
                      background: "#e53935",
                      color: "white",
                      border: "none",
                      padding: "13px",
                      borderRadius: "7px",
                      cursor: "pointer",
                      fontSize: "16px",
                    }}
                  >
                    🚀 Start Plan
                  </button>
                </Link>


              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Plans;