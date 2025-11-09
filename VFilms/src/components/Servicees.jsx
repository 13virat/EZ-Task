import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BG from "./assets/BG.svg";
import vector from "./assets/vector-5.svg";
import filmProd from "./assets/film-prod.jpg";
import branding from "./assets/branding.jpg";
import artCuration from "./assets/art-curation.jpg";
import bottomand from "./assets/bottom-mandana.svg";

export const Servicees = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: "Film Production",
      img: filmProd,
      rotate: "8deg",
      delay: 0.2,
      route: "/services/film-production",
    },
    {
      title: "Branding",
      img: branding,
      rotate: "0deg",
      delay: 0.4,
      route: "/services/brand-production",
    },
    {
      title: "Art Curation",
      img: artCuration,
      rotate: "-8deg",
      delay: 0.6,
      route: "/services/art-production",
    },
  ];

  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { delay, duration: 0.8 } },
  });

  return (
    <section
      className="relative min-h-screen bg-[#fff5f2] overflow-hidden flex flex-col justify-center"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: "cover",
      }}
    >
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center -mt-10 md:-mt-3"
      >
        <h2 className="text-2xl md:text-4xl font-[Halant] text-[#252729]">
          The storyboard reveals the breadth of our craft.
        </h2>

        <img
          src={vector}
          alt="Underline Vector"
          className="mx-auto w-2/3 md:w-1/3 opacity-80"
        />
      </motion.div>

      {/* Service Cards */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-14 mt-12 md:mt-16 px-6 md:px-20 flex-wrap transform scale-90">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            variants={fadeUp(s.delay)}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.05, rotate: 0 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(s.route)}
            className={`relative bg-white shadow-xl p-4 rounded-lg cursor-pointer transform rotate-[${s.rotate}] transition-all duration-500 hover:shadow-2xl`}
          >
            {/* Decorative Tape */}
            <div className="absolute -top-3 left-8 bg-[#f5f0e8] w-24 h-4 rotate-[-5deg] rounded-sm shadow-sm opacity-80"></div>
            <div className="absolute -top-3 right-8 bg-[#f5f0e8] w-24 h-4 rotate-[5deg] rounded-sm shadow-sm opacity-80"></div>

            {/* Image */}
            <img
              src={s.img}
              alt={s.title}
              className="rounded-lg shadow-md w-[280px] md:w-[320px] h-[380px] object-cover"
            />

            {/* Caption */}
            <p className="text-center text-lg font-[Halant] text-[#252729] mt-4">
              {s.title}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Scroll bar indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-2 bg-[#fdd0c1] rounded-full"
      ></motion.div>

      <motion.img
        src={bottomand}
        alt="lower"
        className="absolute bottom-0"
        initial={{ opacity: 0, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      />
    </section>
  );
};
