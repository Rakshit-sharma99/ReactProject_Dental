import React from "react";
import { motion } from "framer-motion";
import { FaTooth, FaSmileBeam, FaMagic, FaBaby, FaMedkit, FaXRay } from "react-icons/fa";

export const Service = () => {
  const services = [
    {
      id: 1,
      name: "Teeth Whitening",
      desc: "Brighten your smile with our safe and effective laser whitening treatments.",
      icon: <FaMagic />,
      color: "from-blue-400 to-cyan-300"
    },
    {
      id: 2,
      name: "Cosmetic Dentistry",
      desc: "Veneers, bonding, and smile makeovers to give you the confidence you deserve.",
      icon: <FaSmileBeam />,
      color: "from-purple-400 to-pink-300"
    },
    {
      id: 3,
      name: "Pediatric Dentistry",
      desc: "Gentle care for children ensuring a comfortable and fear-free experience.",
      icon: <FaBaby />,
      color: "from-yellow-400 to-orange-300"
    },
    {
      id: 4,
      name: "Orthodontics",
      desc: "Invisalign and clear aligners for a perfectly straight smile without braces.",
      icon: <FaTooth />,
      color: "from-green-400 to-emerald-300"
    },
    {
      id: 5,
      name: "Root Canal",
      desc: "Advanced endodontic therapy to save your natural teeth with minimal pain.",
      icon: <FaMedkit />,
      color: "from-red-400 to-rose-300"
    },
    {
      id: 6,
      name: "Dental Implants",
      desc: "Permanent, natural-looking solution for missing teeth using titanium roots.",
      icon: <FaXRay />,
      color: "from-indigo-400 to-blue-300"
    }
  ];

  return (
    <div className="service-page" style={{ paddingTop: '100px', minHeight: '100vh', background: '#fdfdfd' }}>
      <section className="section-padding">
        <div className="container-custom text-center mb-16">
          <motion.h4
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-uppercase"
            style={{ letterSpacing: '2px', color: 'var(--primary-dark)', fontWeight: 'bold' }}
          >
            Our Treatments
          </motion.h4>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ marginBottom: '20px' }}
          >
            Comprehensive <span className="text-gradient">Dental Services</span>
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ maxWidth: '700px', margin: '0 auto' }}
          >
            We offer a full spectrum of dental treatments using the latest technology to ensure the best results for your oral health.
          </motion.p>
        </div>

        <div className="container-custom grid gap-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card relative overflow-hidden group"
              style={{
                padding: '30px',
                textAlign: 'left',
                position: 'relative',
                zIndex: 1
              }}
            >
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 bg-gradient-to-br ${service.color}`}
                style={{
                  width: '64px', height: '64px',
                  borderRadius: '16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: '1.8rem',
                  marginBottom: '1.5rem',
                  background: `linear-gradient(135deg, var(--primary), var(--primary-dark))`
                }}
              >
                {service.icon}
              </div>

              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.name}</h3>
              <p style={{ marginBottom: '1.5rem' }}>{service.desc}</p>

              <button className="text-blue-500 font-semibold flex items-center gap-2 group-hover:translate-x-2 transition-transform" style={{ color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '5px', background: 'none', border: 'none', padding: 0 }}>
                Learn More <span>→</span>
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
