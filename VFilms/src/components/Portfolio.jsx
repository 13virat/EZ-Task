import React, { useState } from "react";
import { motion } from "framer-motion";
import BG from "./assets/BG.svg";
import camLeft from "./assets/cam-group.svg";
import footerVector from "./assets/footer-vector.svg";
import videoFrame from "./assets/vide.svg";
import btnright from "./assets/btnright.svg";
import btnleft from "./assets/btnleft.svg";

export const Portfolio = () => {
  const videos = [
    "https://www.youtube.com/embed/tgbNymZ7vqY?rel=0",
    "https://www.youtube.com/embed/ysz5S6PUM-U?rel=0",
    "https://www.youtube.com/embed/sBws8MSXN7A?rel=0",
  ];

  const [current, setCurrent] = useState(0);

  const nextVideo = () => setCurrent((prev) => (prev + 1) % videos.length);
  const prevVideo = () =>
    setCurrent((prev) => (prev - 1 + videos.length) % videos.length);

  return (
    <section
      className="relative min-h-screen bg-[#fff5f2] overflow-hidden flex flex-col justify-center"
      style={{ backgroundImage: `url(${BG})`, backgroundSize: "cover" }}
    >
      {/* Page Heading */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h2 className="font-[Halant] text-3xl md:text-5xl text-[#252729]">
          The Highlight Reel
        </h2>
        <p className="text-[#252729] text-lg md:text-2xl mt-2 font-[Instrument Sans]">
          Watch the magic we’ve captured.
        </p>
      </motion.div>

      {/* Left camera graphic */}
      <motion.img
        src={camLeft}
        alt="Camera"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="absolute left-4 md:left-16 top-[30%] w-40 md:w-40 opacity-80"
      />

      {/* Right mandala/footer graphic */}
      <motion.img
        src={footerVector}
        alt="Footer Ornament"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="absolute right-4 md:right-0 bottom-0 w-40 md:w-60 opacity-80"
      />

      {/* ================= Video Section ================= */}
      <motion.div
        className="relative flex justify-center items-center mt-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        {/* Frame acts as container */}
        <div className="relative flex justify-center items-center">
          {/* Filmstrip Frame */}
          <img
            src={videoFrame}
            alt="Video Frame"
            className="w-[90%] md:w-[70%] max-w-[1000px] opacity-80"
          />

          {/* Video + Buttons inside frame */}
          <div className="absolute inset-0 flex items-center justify-center gap-4 md:gap-8">
            {/* Left Button */}
            <button
              onClick={prevVideo}
              className="hover:scale-110 transition-transform duration-300"
            >
              <img
                src={btnleft}
                alt="Previous"
                className="w-10 md:w-12 opacity-90 hover:opacity-100 transition-opacity duration-300"
              />
            </button>

            {/* Embedded Video */}
            <iframe
              key={current}
              src={videos[current]}
              title="Highlight Video"
              className="w-[80%] md:w-[50%] aspect-video rounded-lg shadow-lg z-10 border-[6px] border-[#fff5f2]"
              allowFullScreen
            ></iframe>

            {/* Right Button */}
            <button
              onClick={nextVideo}
              className="hover:scale-110 transition-transform duration-300"
            >
              <img
                src={btnright}
                alt="Next"
                className="w-10 md:w-12  opacity-90 hover:opacity-100 transition-opacity duration-300 "
              />
            </button>
          </div>
        </div>
      </motion.div>

      {/* ================= Scroll Indicator ================= */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-2 bg-[#fdd0c1] rounded-full"
      ></motion.div>
    </section>
  );
};
