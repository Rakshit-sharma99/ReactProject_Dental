import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaTooth, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

export const Footer = () => {
    return (
        <footer style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', paddingTop: '60px', paddingBottom: '30px' }}>
            <div className="container-custom">
                <div className="grid md:grid-cols-4 gap-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

                    {/* Brand */}
                    <div className="footer-brand">
                        <div className="flex items-center gap-2 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white"
                                style={{
                                    width: '32px', height: '32px',
                                    background: 'var(--gradient-main)',
                                    borderRadius: '8px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'white'
                                }}
                            >
                                <FaTooth />
                            </div>
                            <span className="font-bold text-xl" style={{ fontSize: '1.2rem', fontWeight: '700' }}>Dental<span style={{ color: 'var(--primary-dark)' }}>Care</span></span>
                        </div>
                        <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                            Providing top-quality dental care with a gentle touch. Your smile is our priority.
                        </p>
                        <div className="social-icons flex gap-4" style={{ display: 'flex', gap: '1rem' }}>
                            {[<FaFacebook />, <FaTwitter />, <FaInstagram />, <FaLinkedin />].map((icon, i) => (
                                <a key={i} href="#" style={{ color: 'var(--text-light)', fontSize: '1.2rem', transition: 'color 0.3s' }}>{icon}</a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: '600' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {['Home', 'Services', 'Book Appointment', 'About Us', 'Contact'].map((item) => (
                                <li key={item} style={{ marginBottom: '0.8rem' }}>
                                    <Link to="/" style={{ color: 'var(--text-light)', textDecoration: 'none', transition: 'color 0.2s' }}>{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: '600' }}>Contact Us</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ display: 'flex', gap: '10px', marginBottom: '1rem', color: 'var(--text-light)' }}>
                                <FaMapMarkerAlt style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '5px' }} />
                                123 Dental Street, Medical District, NY 10001
                            </li>
                            <li style={{ display: 'flex', gap: '10px', marginBottom: '1rem', color: 'var(--text-light)' }}>
                                <FaPhone style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '5px' }} />
                                +1 (555) 123-4567
                            </li>
                            <li style={{ display: 'flex', gap: '10px', marginBottom: '1rem', color: 'var(--text-light)' }}>
                                <FaEnvelope style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '5px' }} />
                                info@dentalcare.com
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: '600' }}>Newsletter</h4>
                        <p style={{ color: 'var(--text-light)', marginBottom: '1rem', fontSize: '0.9rem' }}>Subscribe to get latest updates and offers.</p>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <input
                                type="email"
                                placeholder="Your Email"
                                style={{
                                    padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0', width: '100%', outline: 'none'
                                }}
                            />
                            <button
                                className="btn-primary"
                                style={{
                                    padding: '10px 15px', borderRadius: '8px', fontSize: '0.9rem'
                                }}
                            >Go</button>
                        </div>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '2rem', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                    © 2025 DentalCare Application. All Sights Reserved.
                </div>
            </div>
        </footer>
    );
};
