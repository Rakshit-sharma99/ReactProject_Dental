import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaCalendarAlt, FaUserMd, FaShieldAlt, FaStar } from "react-icons/fa";

export const Home = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  return (
    <div className="home-container" style={{ paddingTop: '80px' }}>

      {/* --- HERO SECTION --- */}
      <section className="hero-section relative overflow-hidden" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center' }}>
        {/* Background Decorative Elements */}
        <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(0,198,255,0.1) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%', zIndex: -1 }}></div>

        <div className="container-custom grid md:grid-cols-2 gap-12 items-center" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem', alignItems: 'center', width: '100%' }}>

          {/* Text Content */}
          <motion.div
            className="hero-text"
          >
            <motion.div variants={fadeInUp} style={{ display: 'inline-block', padding: '8px 16px', background: 'rgba(0,198,255,0.1)', color: 'var(--primary-dark)', borderRadius: '30px', fontWeight: '600', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              ✨ #1 Rated Dental Clinic
            </motion.div>
            <motion.h1 variants={fadeInUp} style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: '800', lineHeight: '1.1', marginBottom: '1.5rem' }}>
              Smile Brighter,<br />
              <span className="text-gradient">Live Better.</span>
            </motion.h1>
            <motion.p variants={fadeInUp} style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '2.5rem', maxWidth: '500px' }}>
              Experience the future of dental care with our high-tech, painless treatments designed for your comfort and confidence.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex gap-4" style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/appointment">
                <button className="btn-primary">
                  <FaCalendarAlt /> Book Appointment
                </button>
              </Link>
              <Link to="/services">
                <button className="btn-outline">
                  View Services
                </button>
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} style={{ marginTop: '3rem', display: 'flex', gap: '2rem' }}>
              <div>
                <h4 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--primary-dark)' }}>15k+</h4>
                <p style={{ fontSize: '0.9rem' }}>Happy Patients</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--primary-dark)' }}>4.9</h4>
                <p style={{ fontSize: '0.9rem' }}>Star Rating</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--primary-dark)' }}>24/7</h4>
                <p style={{ fontSize: '0.9rem' }}>Support</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Content - 3D Illustration Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hero-visual relative"
            style={{ position: 'relative', height: '500px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            {/* Abstract Shapes imitating 3D */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: 'absolute', width: '350px', height: '350px',
                background: 'linear-gradient(135deg, #eef2f3 0%, #ffffff 100%)',
                borderRadius: '50%',
                border: '1px solid white',
                boxShadow: '20px 20px 60px #d1d9e6, -20px -20px 60px #ffffff',
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                zIndex: 1
              }}
            >
              <div style={{ fontSize: '10rem', color: 'var(--primary)' }}>🦷</div>
            </motion.div>

            {/* Floating Badge 1 */}
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="glass-card"
              style={{
                position: 'absolute', top: '10%', right: '10%', padding: '1rem',
                zIndex: 2, display: 'flex', gap: '10px', alignItems: 'center'
              }}
            >
              <div style={{ background: '#e0f2fe', padding: '8px', borderRadius: '50%', color: '#0284c7' }}><FaUserMd /></div>
              <div>
                <p style={{ fontSize: '0.8rem', fontWeight: 'bold', margin: 0, color: 'var(--text-dark)' }}>Expert Doctors</p>
                <p style={{ fontSize: '0.7rem', margin: 0 }}>Top Rated</p>
              </div>
            </motion.div>

            {/* Floating Badge 2 */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="glass-card"
              style={{
                position: 'absolute', bottom: '15%', left: '5%', padding: '1rem',
                zIndex: 2, display: 'flex', gap: '10px', alignItems: 'center'
              }}
            >
              <div style={{ background: '#dcfce7', padding: '8px', borderRadius: '50%', color: '#16a34a' }}><FaShieldAlt /></div>
              <div>
                <p style={{ fontSize: '0.8rem', fontWeight: 'bold', margin: 0, color: 'var(--text-dark)' }}>100% Safe</p>
                <p style={{ fontSize: '0.7rem', margin: 0 }}>Sterilized Tools</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section className="section-padding bg-white" style={{ position: 'relative', zIndex: 1 }}>
        <div className="container-custom text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ marginBottom: '1rem' }}
          >
            Why Choose Our <span className="text-gradient">Clinic?</span>
          </motion.h2>
          <p style={{ maxWidth: '600px', margin: '0 auto' }}>We combine advanced technology with a gentle touch to provide the best dental care experience.</p>
        </div>

        <div className="container-custom grid grid-cols-1 md:grid-cols-3 gap-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { icon: <FaUserMd />, title: "Experienced Staff", desc: "Our team consists of highly trained professionals dedicated to your smile." },
            { icon: <FaShieldAlt />, title: "Latest Technology", desc: "We use state-of-the-art equipment to ensure precise and painless treatments." },
            { icon: <FaStar />, title: "Best Price Guarantee", desc: "Quality dental care shouldn't break the bank. We offer competitive pricing." },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass-card"
              style={{ padding: '2rem', textAlign: 'center', background: '#f8fafc' }}
            >
              <div style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1.5rem' }}>{item.icon}</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- MEET OUR SPECIALISTS --- */}
      <section className="section-padding" style={{ background: '#f8fafc' }}>
        <div className="container-custom text-center mb-16">
          <motion.h4
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ letterSpacing: '2px', color: 'var(--primary-dark)', fontWeight: 'bold', textTransform: 'uppercase' }}
          >
            Our Team
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ marginBottom: '1rem' }}
          >
            Meet Our <span className="text-gradient">Specialists</span>
          </motion.h2>
        </div>

        <div className="container-custom grid gap-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {[
            { name: "Dr. Sarah Johnson", role: "Orthodontist", color: "from-blue-400 to-blue-600" },
            { name: "Dr. Michael Chen", role: "Cosmetic Dentist", color: "from-purple-400 to-purple-600" },
            { name: "Dr. Emily Davis", role: "Pediatric Dentist", color: "from-teal-400 to-teal-600" },
            { name: "Dr. James Wilson", role: "Oral Surgeon", color: "from-orange-400 to-orange-600" },
          ].map((doc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card overflow-hidden group"
              style={{ textAlign: 'center', background: 'white' }}
            >
              <div style={{ height: '200px', background: `linear-gradient(135deg, var(--primary), #e0f2fe)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FaUserMd style={{ fontSize: '5rem', color: 'white', opacity: 0.8 }} />
              </div>
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{doc.name}</h3>
                <p style={{ color: 'var(--primary-dark)', fontWeight: '600', marginBottom: '1rem' }}>{doc.role}</p>
                <button className="btn-outline" style={{ fontSize: '0.8rem', padding: '8px 20px' }}>View Profile</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
