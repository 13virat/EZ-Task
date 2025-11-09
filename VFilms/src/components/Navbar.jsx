// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import vfilmsLogo from "./assets/vfilms-logo.png";
import mail from "./assets/mail.svg";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false); // starts closed
  const navigate = useNavigate();

  const menuItems = [
    { name: "Services", path: "/services" },
    { name: "Their Stories", path: "/their-stories" },
    { name: "Our Story", path: "/our-story" },
    { name: "Varnan", path: "/varnan" },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 bg-white/40 backdrop-blur-md px-6 py-4 flex items-center justify-between"
    >
      {/* --- Logo --- */}
      <Link to="/" className="flex items-center">
        <img src={vfilmsLogo} alt="VFilms" className="h-12 md:h-14" />
      </Link>

      <div className="flex items-center gap-6">
        {/* --- Desktop Menu --- */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="hidden md:flex items-center gap-8 text-[#0f3255] font-[Instrument Sans]"
            >
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="hover:text-[#f15d2b] transition-colors"
                >
                  {item.name}
                </Link>
              ))}

              {/* Let’s Talk Button */}
              <button
                onClick={() => navigate("/contact")}
                className="flex items-center gap-2 bg-[#f15d2b] text-white px-4 py-2 rounded-full shadow-md hover:bg-[#d24a1f] transition-all"
              >
                Let’s Talk <img src={mail} alt="Mail" className="h-5 w-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- Hamburger Toggle (Always visible) --- */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl text-[#0f3255]"
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* --- Mobile Menu --- */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-[70px] left-0 w-full bg-white shadow-md flex flex-col items-center py-6 gap-6 md:hidden"
          >
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-[#0f3255] font-[Instrument Sans] hover:text-[#f15d2b] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            {/* Mobile Let’s Talk Button */}
            <button
              onClick={() => {
                setMenuOpen(false);
                navigate("/contact");
              }}
              className="flex items-center gap-2 bg-[#f15d2b] text-white px-4 py-2 rounded-full shadow-md hover:bg-[#d24a1f] transition-all"
            >
              Let’s Talk <img src={mail} alt="Mail" className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
