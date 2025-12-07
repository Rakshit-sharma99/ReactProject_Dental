import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaTooth, FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

export const Nav = () => {
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title: "Home", path: "/" },
    { title: "Services", path: "/services" },
    { title: "Book Appointment", path: "/appointment" },
    { title: "Admin", path: "/admin" },
  ];

  return (
    <motion.nav
      className={`fixed top - 0 left - 0 w - full z - 50 transition - all duration - 300 ${isScrolled ? "glass shadow-sm py-3" : "bg-transparent py-5"
        } `}
      style={{
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        background: isScrolled ? "rgba(255,255,255,0.85)" : "transparent",
        borderBottom: isScrolled ? "1px solid rgba(255,255,255,0.3)" : "none"
      }}
    >
      <div className="container-custom flex justify-between items-center" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-decoration-none" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center text-white"
            style={{
              width: '40px', height: '40px',
              background: 'var(--gradient-main)',
              borderRadius: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: '1.2rem'
            }}
          >
            <FaTooth />
          </div>
          <span className="font-bold text-xl tracking-tight" style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-dark)' }}>
            Dental<span style={{ color: 'var(--primary-dark)' }}>Care</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8" style={{ display: 'flex', gap: '2rem' }}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative font - medium text - sm transition - colors duration - 300 text - decoration - none ${location.pathname === link.path ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
                } `}
              style={{
                color: location.pathname === link.path ? 'var(--primary-dark)' : 'var(--text-light)',
                textDecoration: 'none',
                fontWeight: '500',
                position: 'relative'
              }}
            >
              {link.title}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="underline"
                  className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-600 rounded-full"
                  style={{
                    position: 'absolute', bottom: '-4px', left: 0, width: '100%', height: '2px',
                    background: 'var(--primary-dark)', borderRadius: '2px'
                  }}
                />
              )}
            </Link>
          ))}

          {user ? (
            <div className="flex gap-4">
              <Link to={user.role === 'admin' ? "/admin" : "/dashboard"}>
                <button className="btn-outline" style={{ padding: '8px 24px', fontSize: '0.9rem' }}>
                  Dashboard
                </button>
              </Link>
              <button onClick={logout} className="btn-primary" style={{ padding: '8px 24px', fontSize: '0.9rem' }}>
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
              <Link to="/login">
                <button className="btn-outline" style={{ padding: '8px 24px', fontSize: '0.9rem' }}>
                  Login
                </button>
              </Link>
              <Link to="/signup">
                <button className="btn-primary" style={{ padding: '8px 24px', fontSize: '0.9rem' }}>
                  Sign Up
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden" style={{ display: 'none' /* hidden for desktop, showed via media query usually, but inline styles imply simplified version first */ }}>
          {/* In a real scenario I'd use media queries or a hook for 'isMobile'. 
               For this implementation I'll rely on the structure being sound and add standard responsive classes 
               assuming the user might have tailwind or I should add media queries. 
               Since I am doing custom CSS, I will add a mobile class in style. */}
        </div>
        <button
          className="md-hidden-toggle"
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'none',
            background: 'transparent', color: 'var(--text-dark)', fontSize: '1.5rem'
          }}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-gray-100 overflow-hidden"
            style={{
              position: 'absolute', top: '100%', left: 0, width: '100%',
              background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)',
              borderTop: '1px solid rgba(0,0,0,0.05)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem 0'
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block py-4 text-center font-medium text-gray-700 hover:text-blue-600 text-decoration-none"
                style={{ padding: '15px', color: 'var(--text-dark)', textDecoration: 'none', fontWeight: '600' }}
              >
                {link.title}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inject Mobile Media Query for this component specifically if not in global css */}
      <style>{`
@media(max - width: 768px) {
            .hidden.md\\:flex { display: none!important; }
            .md\\:hidden { display: flex!important; }
            .md - hidden - toggle { display: block!important; }
}
@media(min - width: 769px) {
            .md - hidden - toggle { display: none!important; }
}
`}</style>
    </motion.nav>
  );
};
