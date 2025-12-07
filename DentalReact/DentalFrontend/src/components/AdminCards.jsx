import React from "react";
import { motion } from "framer-motion";
import { FaCheck, FaTimes, FaCalendarAlt, FaClock, FaUser, FaPhone } from "react-icons/fa";

export function AdminCards(props) {
  //Handle Accept
  async function handleAccept() {
    try {
      const res = await fetch(`http://localhost:3000/user/accept/${props._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (res.ok) {
        alert("Appointment Accepted ✅");
        window.location.reload(); // Simple reload to reflect changes
      }
    } catch (err) {
      alert("Error accepting appointment");
    }
  }

  //Handle Decline
  async function handleDecline() {
    try {
      const res = await fetch(`http://localhost:3000/user/decline/${props._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (res.ok) {
        alert("Appointment Declined ❌");
        window.location.reload(); // Simple reload to reflect changes
      }
    } catch (err) {
      alert("Error declining appointment");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: props.index * 0.1 }}
      className="glass-card"
      style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'white' }}
    >
      <div className="flex justify-between items-start" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--primary-dark)' }}>{props.name}</h3>
          <p style={{ fontSize: '0.9rem', color: '#64748b' }}>{props.service}</p>
        </div>
        <div style={{
          padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold',
          background: props.status === 'Predicted' ? '#e0f2fe' : props.status === 'Accepted' ? '#dcfce7' : '#fee2e2',
          color: props.status === 'Predicted' ? '#0284c7' : props.status === 'Accepted' ? '#16a34a' : '#ef4444'
        }}>
          {props.status || 'Pending'}
        </div>
      </div>

      <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.95rem', color: '#475569' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FaCalendarAlt style={{ color: 'var(--primary)' }} /> {props.date}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FaClock style={{ color: 'var(--primary)' }} /> {props.time || "N/A"}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FaPhone style={{ color: 'var(--primary)' }} /> {props.phone}
        </div>
      </div>

      <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
        <button
          onClick={handleAccept}
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            color: 'white',
            fontWeight: '600',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)'
          }}
        >
          <FaCheck /> Accept
        </button>
        <button
          onClick={handleDecline}
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '12px',
            background: 'white',
            border: '1px solid #ef4444',
            color: '#ef4444',
            fontWeight: '600',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
          }}
        >
          <FaTimes /> Decline
        </button>
      </div>
    </motion.div>
  );
}
