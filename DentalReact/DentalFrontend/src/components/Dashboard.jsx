import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaCalendar, FaClock, FaStethoscope, FaSpinner } from "react-icons/fa";

export const Dashboard = () => {
    const { user, token } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) fetchMyAppointments();
    }, [token]);

    const fetchMyAppointments = async () => {
        try {
            // We need a new backend endpoint for this: GET /user/my-appointments
            // For now, I will assume we might filter on frontend or add the route
            // Let's add the route first.
            // Wait, I should add the route in backend first.
            // Falling back to "view all" but filtering by ID if backend sends all (temporary)
            // ACTUALLY: I will implement the backend route now.
            const res = await fetch("http://localhost:3000/user/my-appointments", {
                headers: { "auth-token": token }
            });
            if (res.ok) {
                const data = await res.json();
                setAppointments(data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="flex justify-center items-center h-screen"><FaSpinner className="animate-spin text-4xl text-blue-500" /></div>;

    return (
        <div className="dashboard-page" style={{ paddingTop: '100px', minHeight: '100vh', background: '#f8fafc' }}>
            <div className="container-custom">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">My Appointments</h1>
                    <Link to="/appointment">
                        <button className="btn-primary">Book New</button>
                    </Link>
                </div>

                {appointments.length === 0 ? (
                    <div className="text-center py-20">
                        <h3 className="text-xl text-gray-500">You haven't booked any appointments yet.</h3>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {appointments.map(apt => (
                            <motion.div
                                key={apt._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="glass-card"
                                style={{ padding: '1.5rem', background: 'white' }}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${apt.status === 'accepted' ? 'bg-green-100 text-green-700' :
                                            apt.status === 'declined' ? 'bg-red-100 text-red-700' :
                                                'bg-yellow-100 text-yellow-700'
                                        }`}>
                                        {apt.status}
                                    </span>
                                    <span className="text-sm text-gray-400">ID: {apt._id.slice(-4)}</span>
                                </div>

                                <h3 className="text-xl font-bold mb-2">{apt.service}</h3>

                                <div className="space-y-2 text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <FaCalendar className="text-blue-400" /> {apt.date}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaClock className="text-blue-400" /> {apt.time}
                                    </div>
                                </div>

                                {apt.status === 'pending' && (
                                    <button className="w-full mt-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                                        Modify Request
                                    </button>
                                )}
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
