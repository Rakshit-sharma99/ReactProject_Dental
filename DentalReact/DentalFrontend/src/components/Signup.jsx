import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

export const Signup = () => {
    const { login } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const res = await fetch("http://localhost:3000/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Signup failed");
            login(data.user, data.token);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="signup-page flex items-center justify-center" style={{ minHeight: '100vh', background: 'radial-gradient(circle at center, #f0f9ff 0%, #e0f2fe 100%)' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card"
                style={{ padding: '3rem', width: '100%', maxWidth: '400px', background: 'rgba(255,255,255,0.7)' }}
            >
                <h2 className="text-center mb-6 text-gradient font-bold" style={{ fontSize: '2rem' }}>Create Account</h2>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="form-group relative">
                        <FaUser className="absolute top-3 left-3 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full pl-10 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            style={{ paddingLeft: '2.5rem' }}
                            value={name} onChange={e => setName(e.target.value)} required
                        />
                    </div>
                    <div className="form-group relative">
                        <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full pl-10 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            style={{ paddingLeft: '2.5rem' }}
                            value={email} onChange={e => setEmail(e.target.value)} required
                        />
                    </div>
                    <div className="form-group relative">
                        <FaLock className="absolute top-3 left-3 text-gray-400" />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full pl-10 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            style={{ paddingLeft: '2.5rem' }}
                            value={password} onChange={e => setPassword(e.target.value)} required
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn-primary w-full py-3 mt-4 text-lg font-bold shadow-lg"
                    >
                        Sign Up
                    </motion.button>
                </form>

                <p className="text-center mt-6 text-gray-600">
                    Already have an account? <Link to="/login" className="text-blue-500 font-bold hover:underline">Login</Link>
                </p>
            </motion.div>
        </div>
    );
};
