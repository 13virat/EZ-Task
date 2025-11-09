// src/components/AboutTeam.jsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BG from "./assets/BG.svg";
import groupSilhouette from "./assets/group-9.png";
import indiaGate from "./assets/india-gate.png";
import club from "./assets/club.svg";

export const AboutTeam = () => {
  const navigate = useNavigate();

  const fadeIn = (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { delay, duration: 0.8 } },
  });

  return (
    <section
      className="min-h-screen bg-[#fff5f2] overflow-hidden"
      style={{ backgroundImage: `url(${BG})`, backgroundSize: "cover" }}
    >
      <div className="flex flex-col md:flex-row">
        {/* Left Content */}
        <div className="mt-28 ml-10 md:ml-20">
          {/* --- Team Description --- */}
          <motion.div
            style={{
              backgroundImage: `url(${groupSilhouette})`,
              backgroundSize: "cover",
            }}
            className="max-w-md md:max-w-lg p-6 text-[#0f3255] font-[Halant] leading-relaxed pb-16 -mt-12"
            variants={fadeIn(0.3)}
            initial="hidden"
            animate="visible"
          >
            <p style={{ transform: "rotate(-11deg)", padding: "4rem" }}>
              Some craft films. Some build brands. Some curate art. We bring it all
              together — a collective of storytellers driven by one belief: every
              project deserves to be more than just a message; it should become a
              masterpiece.
              <br />
              From first spark to final frame, from raw ideas to timeless visuals —
              we shape stories that stay with you.
            </p>
          </motion.div>

          {/* --- Sticky Background Elements --- */}
          <motion.img
            src={indiaGate}
            alt="India Gate"
            className="md:w-72 opacity-90"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          />
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center items-center text-center w-full md:w-1/2">
          <motion.img
            src={club}
            alt=""
            className="mt-24 w-[90%] md:w-[50rem] opacity-60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          />

          {/* --- CTA Text --- */}
          <motion.p
            variants={fadeIn(1.5)}
            initial="hidden"
            animate="visible"
            className="text-lg md:text-2xl text-[#252729] font-[Halant] mt-4 px-6"
          >
            Take a closer look at the stories V bring to life.
          </motion.p>

          {/* --- CTA Button (Fixed OnClick Route) --- */}
          <motion.button
            variants={fadeIn(1.8)}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.1 }}
            onClick={() => navigate("/portfolio")}
            className="bg-[#f15d2b] text-white px-6 py-3 rounded-full shadow-md hover:bg-[#d24a1f] transition-all mt-4"
          >
            View Portfolio
          </motion.button>
        </div>
      </div>
    </section>
  );
};
