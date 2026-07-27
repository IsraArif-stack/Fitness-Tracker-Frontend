import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams, useLocation } from 'react-router-dom';

const PlanDetails = ({ plan: propPlan }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id: paramId } = useParams();

  const [plan, setPlan] = useState(propPlan || location.state?.plan || null);
  const [loading, setLoading] = useState(false);
  const [fetchingPlan, setFetchingPlan] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // 1. Fetch Plan details if needed
  useEffect(() => {
    const fetchPlanDetails = async () => {
      const activePlanId = paramId || location.state?.planId;
      if (!plan && activePlanId) {
        setFetchingPlan(true);
        try {
          const response = await axios.get(`http://localhost:5000/api/plans/${activePlanId}`);
          setPlan(response.data.plan || response.data);
        } catch (err) {
          console.error("Plan fetch error:", err);
          setErrorMsg("Failed to load plan details.");
        } finally {
          setFetchingPlan(false);
        }
      }
    };

    fetchPlanDetails();
  }, [paramId, plan, location.state]);

  // 2. Start Workout Handler
  const handleStartWorkout = async () => {
    setLoading(true);
    setErrorMsg('');

    let extractedUserId = null;
    const storedUserRaw = localStorage.getItem('user') || localStorage.getItem('userInfo');

    if (storedUserRaw) {
      try {
        const parsedUser = JSON.parse(storedUserRaw);
        extractedUserId = parsedUser?.id || parsedUser?._id || parsedUser?.user_id || parsedUser?.userId;
      } catch (e) {
        console.error("User JSON Parse Error:", e);
      }
    }

    const validUserId = Number(extractedUserId) > 0 ? Number(extractedUserId) : 1;
    const urlPathId = window.location.pathname.split('/').filter(Boolean).pop();

    const rawPlanId = 
      plan?.id || 
      plan?._id || 
      plan?.plan_id || 
      paramId || 
      location.state?.planId || 
      location.state?.plan?.id ||
      urlPathId;

    const parsedPlanId = Number(rawPlanId);
    const validPlanId = (!isNaN(parsedPlanId) && parsedPlanId > 0) ? parsedPlanId : 1;

    const requestBody = {
      userId: validUserId,
      planId: validPlanId,
      exercises: plan?.exercises || [],
      date: new Date().toISOString()
    };

    const token = localStorage.getItem('token');

    try {
      const response = await axios.post(
        'http://localhost:5000/api/workouts',
        requestBody,
        {
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` })
          }
        }
      );

      if (response.data.success || response.status === 201 || response.status === 200) {
        navigate('/workout-log', { state: { workout: response.data.workout || response.data } });
      }
    } catch (err) {
      console.error("❌ API Error:", err.response?.data);
      const backendError = err.response?.data?.message || 'Failed to start workout.';
      setErrorMsg(backendError);
    } finally {
      setLoading(false);
    }
  };

  const defaultImage = "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop";

  if (fetchingPlan) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px', fontFamily: "'Poppins', sans-serif", color: '#555' }}>
        <div style={{ fontSize: '30px', marginBottom: '10px' }}>⏳</div>
        <h2 style={{ fontWeight: '500' }}>Loading Plan Details...</h2>
      </div>
    );
  }

  return (
    <div style={{ 
      backgroundColor: '#f4f6f8', 
      minHeight: '100vh', 
      padding: '30px 20px', 
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" 
    }}>
      {/* Container */}
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        
        {/* Top Back Navigation */}
        <button 
          onClick={() => navigate('/plans')}
          style={{
            background: 'none',
            border: 'none',
            color: '#555',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 12px',
            borderRadius: '8px',
            backgroundColor: '#ffffff',
            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            transition: 'all 0.2s ease'
          }}
        >
          ← Back to Plans
        </button>

        {/* Main Card */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 12px 35px rgba(0,0,0,0.06)',
          overflow: 'hidden',
          border: '1px solid #eef0f2'
        }}>
          
          {/* Header Image with Overlay */}
          <div style={{ width: '100%', height: '280px', position: 'relative', overflow: 'hidden' }}>
            <img 
              src={plan?.image || defaultImage} 
              alt={plan?.title || 'Workout Plan'} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)'
            }} />
            
            {/* Level Badge */}
            <span style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              backgroundColor: '#e74c3c',
              color: '#ffffff',
              padding: '6px 16px',
              borderRadius: '30px',
              fontSize: '13px',
              fontWeight: '700',
              letterSpacing: '0.5px',
              boxShadow: '0 4px 10px rgba(231,76,60,0.3)'
            }}>
              {plan?.level || 'Beginner'}
            </span>

            {/* Title over Image */}
            <div style={{ position: 'absolute', bottom: '20px', left: '25px', right: '25px', color: '#fff' }}>
              <h1 style={{ fontSize: '30px', fontWeight: '800', margin: '0 0 5px 0', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                {plan?.title || plan?.name || 'Beginner Fitness Plan'}
              </h1>
            </div>
          </div>

          {/* Card Body Content */}
          <div style={{ padding: '30px' }}>
            
            {/* Description */}
            <p style={{ 
              fontSize: '15px', 
              color: '#555', 
              lineHeight: '1.7', 
              marginTop: '0', 
              marginBottom: '25px' 
            }}>
              {plan?.description || 'Build strength, improve stamina, and keep your routine consistent with this workout plan.'}
            </p>

            {/* Stats Grid Bar */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '15px', 
              marginBottom: '30px',
              backgroundColor: '#f8f9fa',
              padding: '18px',
              borderRadius: '14px',
              border: '1px solid #eef0f2'
            }}>
              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '12px', color: '#888', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                  ⏱️ Duration
                </span>
                <strong style={{ fontSize: '16px', color: '#2c3e50', fontWeight: '700' }}>
                  {plan?.duration || '4 Weeks'}
                </strong>
              </div>
              
              <div style={{ textAlign: 'center', borderLeft: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '12px', color: '#888', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                  🏋️ Target Focus
                </span>
                <strong style={{ fontSize: '16px', color: '#2c3e50', fontWeight: '700' }}>
                  Full Body
                </strong>
              </div>
            </div>

            {/* Exercise List Section */}
            <div style={{ marginBottom: '30px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#2c3e50', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>🎯</span> Included Exercises
              </h3>

              {plan?.exercises && plan.exercises.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {plan.exercises.map((item, index) => (
                    <div key={index} style={{
                      padding: '14px 18px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #eef0f2',
                      borderRadius: '12px',
                      display: 'flex',
                      justify: 'space-between',
                      alignItems: 'center',
                      boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
                    }}>
                      <span style={{ fontWeight: '600', color: '#333', fontSize: '15px' }}>
                        {item.name || item.exerciseName}
                      </span>
                      <span style={{ 
                        fontSize: '13px', 
                        fontWeight: '600',
                        color: '#e74c3c', 
                        backgroundColor: '#fdeded', 
                        padding: '4px 12px', 
                        borderRadius: '20px' 
                      }}>
                        {item.sets || 3} Sets × {item.reps || 10} Reps
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '16px', 
                  backgroundColor: '#f8f9fa', 
                  borderRadius: '12px',
                  border: '1px dashed #cbd5e1',
                  color: '#64748b',
                  fontSize: '14px'
                }}>
                  ✨ Standard routine exercises will be dynamically loaded into your logger upon starting.
                </div>
              )}
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div style={{ 
                color: '#721c24', 
                backgroundColor: '#f8d7da', 
                borderColor: '#f5c6cb',
                padding: '12px 16px', 
                borderRadius: '10px', 
                marginBottom: '20px',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                ⚠️ {errorMsg}
              </div>
            )}

            {/* Action Button */}
            <button 
              onClick={handleStartWorkout} 
              disabled={loading}
              style={{
                width: '100%',
                backgroundColor: loading ? '#95a5a6' : '#e74c3c',
                color: '#ffffff',
                padding: '16px',
                fontSize: '17px',
                fontWeight: '700',
                border: 'none',
                borderRadius: '12px',
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: '0 6px 18px rgba(231, 76, 60, 0.35)',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                gap: '10px'
              }}
            >
              <span>🚀</span> {loading ? 'Preparing Session...' : 'Start Workout Plan'}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanDetails;