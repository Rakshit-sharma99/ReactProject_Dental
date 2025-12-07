import { useEffect, useState } from "react";
import { AdminCards } from "./AdminCards";
import { motion } from "framer-motion";

export function Admin() {
  const [appointment, setAppointment] = useState([]);

  async function handleData() {
    try {
      const res = await fetch("http://localhost:3000/user/view", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (res.ok) {
        const parsed = await res.json();
        setAppointment(parsed);
      }
    } catch (err) {
      console.error("Failed to fetch appointments", err);
    }
  }

  useEffect(() => {
    handleData();
  }, []);

  return (
    <div className="admin-page" style={{ paddingTop: '100px', minHeight: '100vh', background: '#f8fafc' }}>
      <div className="container-custom">
        <div className="text-center mb-12">
          <h1 className="text-gradient">Admin Dashboard</h1>
          <p>Manage your patient appointments.</p>
        </div>

        {appointment.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            <h3>No appointments found.</h3>
          </div>
        ) : (
          <div className="grid gap-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {appointment.map((item, index) => {
              return (
                <AdminCards
                  key={item._id}
                  _id={item._id}
                  name={item.name}
                  email={item.email}
                  phone={item.phone}
                  date={item.date}
                  service={item.service || "General Checkup"} // Handling if service is missing
                  time={item.time}
                  message={item.message}
                  status={item.status}
                  index={index}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
