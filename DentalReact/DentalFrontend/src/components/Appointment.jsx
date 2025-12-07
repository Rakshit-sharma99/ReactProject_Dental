import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCalendarCheck, FaClock, FaUser, FaPhone, FaEnvelope, FaCommentDots } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const Appointment = () => {
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    date: "",
    time: "",
    service: "Checkup",
    message: ""
  });

  const [status, setStatus] = useState({ loading: false, error: null, success: false });

  // Get today's date for min attribute
  const today = new Date().toISOString().split("T")[0];

  // Generate Time Slots (10am - 5pm)
  const timeSlots = [];
  for (let i = 10; i <= 17; i++) {
    timeSlots.push(`${i}:00`);
    timeSlots.push(`${i}:30`);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("Please Login to Book an Appointment");
      navigate("/login");
      return;
    }

    setStatus({ loading: true, error: null, success: false });

    try {
      const response = await fetch("http://localhost:3000/user/appointment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token // Send JWT
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ loading: false, error: null, success: true });
        setFormData({ name: user?.name || "", email: user?.email || "", phone: formData.phone, date: "", time: "", service: "Checkup", message: "" });
        alert("Appointment Request Sent! We will contact you shortly.");
      } else {
        const data = await response.json();
        throw new Error(data.message || "Failed to submit");
      }
    } catch (err) {
      console.error(err);
      setStatus({ loading: false, error: "Something went wrong. Please try again.", success: false });
      alert(err.message);
    }
  };

  return (
    <div className="appointment-page" style={{ paddingTop: '100px', minHeight: '100vh', background: 'radial-gradient(circle at top right, #e0faff 0%, #ffffff 40%)' }}>

      <div className="container-custom grid md:grid-cols-2 gap-12 items-center" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>

        {/* Left Side: Context */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span style={{ color: 'var(--primary-dark)', fontWeight: '600', letterSpacing: '1px' }}>BOOK ONLINE</span>
          <h1 style={{ fontSize: '3.5rem', lineHeight: '1.2', marginBottom: '1.5rem' }}>
            Ready for a <br />
            <span className="text-gradient">Brighter Smile?</span>
          </h1>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: 'var(--text-light)' }}>
            Schedule your visit in just a few clicks. We offer flexible timing (10 AM - 5 PM) excluding past dates.
          </p>

          <div className="info-cards" style={{ display: 'grid', gap: '1rem' }}>
            <div className="glass-card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--primary)', fontSize: '1.5rem' }}><FaCalendarCheck /></div>
              <div>
                <h5 style={{ margin: 0 }}>Easy Scheduling</h5>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>Choose your preferred slot</p>
              </div>
            </div>
            <div className="glass-card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--primary)', fontSize: '1.5rem' }}><FaClock /></div>
              <div>
                <h5 style={{ margin: 0 }}>Zero Waiting</h5>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>We respect your time</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card"
          style={{ padding: '3rem' }}
        >
          <h3 style={{ textAlign: 'center', marginBottom: '2rem' }}>Appointment Form</h3>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-dark)' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <FaUser style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input
                  type="text"
                  placeholder="John Doe"
                  required
                  readOnly={!!user} // If logged in, name is read-only or pre-filled
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%', padding: '12px 12px 12px 45px',
                    borderRadius: '12px', border: '1px solid #e2e8f0',
                    background: user ? '#f1f5f9' : 'rgba(255,255,255,0.5)', outline: 'none'
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone</label>
                <div style={{ position: 'relative' }}>
                  <FaPhone style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input
                    type="tel"
                    placeholder="+1 234 567"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%', padding: '12px 12px 12px 45px',
                      borderRadius: '12px', border: '1px solid #e2e8f0',
                      background: 'rgba(255,255,255,0.5)', outline: 'none'
                    }}
                  />
                </div>
              </div>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
                <div style={{ position: 'relative' }}>
                  <FaEnvelope style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input
                    type="email"
                    placeholder="john@example.com"
                    required
                    readOnly={!!user}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%', padding: '12px 12px 12px 45px',
                      borderRadius: '12px', border: '1px solid #e2e8f0',
                      background: user ? '#f1f5f9' : 'rgba(255,255,255,0.5)', outline: 'none'
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Service</label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                style={{
                  width: '100%', padding: '12px',
                  borderRadius: '12px', border: '1px solid #e2e8f0',
                  background: 'rgba(255,255,255,0.5)', outline: 'none'
                }}
              >
                <option>General Checkup</option>
                <option>Teeth Whitening</option>
                <option>Root Canal</option>
                <option>Orthodontics</option>
                <option>Other</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Date</label>
                <input
                  type="date"
                  required
                  min={today} // Disable past dates
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  style={{
                    width: '100%', padding: '12px',
                    borderRadius: '12px', border: '1px solid #e2e8f0',
                    background: 'rgba(255,255,255,0.5)', outline: 'none'
                  }}
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Time</label>
                <select
                  required
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  style={{
                    width: '100%', padding: '12px',
                    borderRadius: '12px', border: '1px solid #e2e8f0',
                    background: 'rgba(255,255,255,0.5)', outline: 'none'
                  }}
                >
                  <option value="">Select Slot</option>
                  {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message (Optional)</label>
              <textarea
                placeholder="Any specific concerns?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{
                  width: '100%', padding: '12px', minHeight: '80px',
                  borderRadius: '12px', border: '1px solid #e2e8f0',
                  background: 'rgba(255,255,255,0.5)', outline: 'none',
                  resize: 'vertical'
                }}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={status.loading}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', opacity: status.loading ? 0.7 : 1 }}
            >
              {status.loading ? "Sending Request..." : "Confirm Booking"}
            </motion.button>

          </form>
        </motion.div>
      </div>
    </div>
  );
};
