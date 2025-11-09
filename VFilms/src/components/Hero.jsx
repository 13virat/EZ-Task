// src/components/Hero.jsx
import React from "react";
import { motion } from "framer-motion";
import BG from "./assets/BG.svg";
import mandala from "./assets/hero-mandala.svg";
import vfilmsLogo from "./assets/vfilms-logo.png";
import { Navbar } from "./Navbar";

export const Hero = () => {
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center items-center bg-[#fff5f2] overflow-hidden"
      style={{ backgroundImage: `url(${BG})`, backgroundSize: "cover" }}
    >
      

      {/* Mandala Animation */}
  

      {/* VFilms Logo */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="absolute left-10 md:left-40 flex flex-col items-center z-10"
      >
      <motion.img
        src={mandala}
        alt="Mandala"
        className="absolute w-[600px] md:w-[800px] opacity-25 top-1/2 transform -translate-y-1/2 animate-[spin_60s_linear_infinite] mt-4"
        style={{ zIndex: 0 }}
      />
        <img src={vfilmsLogo} style={{ zIndex: 0 }} alt="VFilms" className="w-64 md:w-96" />
      </motion.div>

      {/* Text Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-center md:ml-[500px] z-10 px-6 mt-20"
      >
  <h1 className="font-display text-4xl md:text-6xl text-[#0f3255] leading-tight max-w-[464px]">
  Varnan is where stories find their voice and form
</h1>

        <p className="text-[#f15d2b] font-[Halant] text-xl md:text-2xl mt-4">
          Films . Brands . Art
        </p>
        <p className="max-w-[400px] text-center text-gray-700 text-xs md:text-xs font-[Instrument Sans] mx-auto leading-relaxed mt-16">
  Since 2009, V’ve been telling stories — stories of people, their journeys, and the places that shape them. 
  Some begin in polished boardrooms, others in humble village squares. 
  But every story starts the same way — by listening with intention. 
  V believes it takes trust, patience, and an eye for the unseen to capture what truly matters. 
  V doesn’t just tell stories — V honors them.
</p>

      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        onClick={scrollToNext}
        whileHover={{ scale: 1.1 }}
        className="absolute bottom-6 w-32 h-2 bg-[#fdd0c1] rounded-full cursor-pointer hover:bg-[#fbbca4] transition-all"
      ></motion.div>
    </section>
  );
};
