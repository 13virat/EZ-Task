// src/components/AboutUs.jsx
import React from "react";
import { motion } from "framer-motion";
import BG from "./assets/BG.svg";
import objects from "./assets/OBJECTS-1.svg";
import { Navbar } from "./Navbar";
import "./AboutUs.css";
import logoCircle from "./assets/circle.png";
import paper from "./assets/paper.png"
import { p } from "framer-motion/client";
export const AboutUs = () => {
  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, delay },
    },
  });

  return (
    <section
      className="relative min-h-screen bg-[#fff5f2] overflow-hidden flex flex-col justify-center"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: "cover",
      }}
    >
      

      {/* ---- Left Section ---- */}
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-8 md:px-20 ">
        {/* Left Column */}
        <motion.div
          className="w-full md:w-1/2 space-y-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
         <motion.h2
  variants={fadeUp(0.1)}
  className="font-[Halant] text-[#252729] font-thin text-[28px]"
>
  A montage of familiar faces and names.
</motion.h2>


          <motion.p
            variants={fadeUp(0.3)}
            className="max-w-[400px] text-center text-[16px] text-lg text-[#252729] font-[Instrument Sans] leading-relaxed"
          >
            Some stories come from the biggest names. Others begin with bold,
            rising voices. We’ve been fortunate to walk alongside both —
            listening, creating, and building stories that matter.
          </motion.p>

          {/* Stats Cards */}
          <motion.div
            variants={fadeUp(0.5)}
            className="flex justify-center gap-0 -space-x-20 mt-10"
          >
            {[
              { num: "85+", label: "Projects" },
              { num: "50+", label: "Happy Clients" },
              { num: "10+", label: "Experts Team" },
            ].map((item, idx) => (

              <div style={{
                width:'16rem',
                height:'16rem',
                backgroundImage: `url(${paper})`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                borderRadius: '8px',
                padding: '1rem',
              }}>
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className="p-2 md:p-8 rotate-[10deg] flex flex-col justify-center items-center text-center h-full"
              >
                <h3 className="text-4xl md:text-4xl font-[Instrument Sans] text-[#103255] ">
                  {item.num}
                </h3>
                <p className="text-[#f15d2b] font-[Instrument Sans] text-lg">
                  {item.label}
                </p>
              </motion.div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ---- Right Column ---- */}
        <motion.div
          className="w-full flex flex-col md:w-1/2 mt-16 md:mt-0 text-center justify-flex-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3
            variants={fadeUp(0.4)}
            className="font-display text-3xl md:text-5xl text-[#0f3255] leading-snug top-32 absolute mr-12"
          >
            Every project is more than just a brief — it’s a new chapter waiting
            to be written.
            <br />
            Together, we’ve crafted tales that inspire, connect, and endure.
          </motion.h3>

          {/* Floating Logos */}
         <div>

          {/* Decorative Image */}
          <motion.img
            src={objects}
            alt="Decorative"
            variants={fadeUp(1)}
            className="w-80 md:w-[400px] opacity-90 bottom-0 z-9 absolute bottom-0 right-0"
          />
         <img src={logoCircle} alt="Floating Logos" className="md:w-[600px] opacity-90 logo-circle z-0 -bottom-60 -right-20 absolute" />

          </div>

        </motion.div>
      </div>

      {/* Scroll bar indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-2 bg-[#fdd0c1] rounded-full"
      ></motion.div>
    </section>
  );
};
