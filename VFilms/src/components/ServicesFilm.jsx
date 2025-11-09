import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BG from "./assets/BG.svg";
import vector from "./assets/vector-5.svg";
import filmImg from "./assets/cameras/prod.png";
import cam1 from "./assets/cameras/camera-01.svg";
import cam2 from "./assets/cameras/camera-4.svg";
import cam3 from "./assets/cameras/camera-03.svg";
import cam4 from "./assets/cameras/camera-2.svg";
import arrow from "./assets/Arrow.svg";


export const ServicesFilm = () => {
  const navigate = useNavigate();

  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { delay, duration: 0.8 } },
  });

  return (
    <section
      className="relative min-h-screen bg-[#fff5f2] overflow-hidden flex flex-col"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: "cover",
      }}
    >
     

      {/* Header */}
      <motion.h2
        initial="hidden"
        animate="visible"
        variants={fadeUp(0.2)}
        className="text-center text-2xl md:text-4xl font-[Halant] text-[#252729] mt-24 px-4"
      >
        "Filmmaking is a chance to live many lifetimes." — Robert Altman
      </motion.h2>

      <motion.img
        src={vector}
        alt="underline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="mx-auto mt-2 w-2/3 md:w-1/3 opacity-80"
      />
<div>
 {/* Back Button */}
     <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => navigate("/services")}
  className="ml-[100px] border border-[#f15d2b] text-[#f15d2b] rounded-full px-5 py-2 flex items-center gap-2 shadow-md hover:bg-[#f15d2b] hover:text-white transition"
>
  ← Back
</motion.button>

     {/* Main Content */}
<div className="relative flex flex-col md:flex-row justify-center items-start gap-10 md:gap-10 px-6 md:px-20">
   
  {/* Image Card */}
  <motion.div
    variants={fadeUp(0.4)}
    initial="hidden"
    animate="visible"
    className="bg-white shadow-2xl p-4 md:p-6 flex flex-col items-center transform scale-75 -mt-16"
  >

    <img
      src={filmImg}
      alt="Film Production"
      className="w-[300px] md:w-[400px] object-cover"
    />
    <p className="text-center text-lg font-[Halant] text-[#252729] mt-4">
      Film Production
    </p>
  </motion.div>

  {/* Description */}
  <motion.div
  variants={fadeUp(0.6)}
  initial="hidden"
  animate="visible"
  className="max-w-[418px] text-[#252729] font-[Instrument Sans] font-extralight text-[19px] leading-relaxed"
>
  <p>
    Who says films are just an escape?
    <br />
    We see them as a way to live many lives — to feel, to explore, and
    to tell stories that stay.
    <br />
    And with each film, we carry new memories and new reasons to keep
    creating.
  </p>

  <p className=" ">V crafts:</p>
  <ul className="list-disc ml-6 space-y-1">
    <li>Documentaries</li>
    <li>Corporate Videos</li>
    <li>2D Animation Videos</li>
    <li>3D Animation Videos</li>
  </ul>

  {/* Explore */}
  <div className="mt-24 flex flex-col  gap-3">
    <span className="text-[#252729] text-lg">Explore Now</span>
    <motion.img
      src={arrow}
      alt="arrow"
      animate={{ x: [0, 8, 0] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
      className="w-32"
    />
  </div>
</motion.div>

</div>
</div>

      {/* Cameras (decorative) */}
      <motion.img
        src={cam2}
        alt="Camera"
        className="absolute bottom-10 right-10 w-20 md:w-28 opacity-90 transform scale-75"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      />
      <motion.img
        src={cam4}
        alt="Camera"
        className="absolute bottom-12 left-10 w-24 md:w-32 opacity-90 transform scale-75"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
      />
      <motion.img
        src={cam1}
        alt="Camera"
        className="absolute top-20 right-16 w-24 md:w-32 opacity-90 transform scale-75"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4 }}
      />
      <motion.img
        src={cam3}
        alt="Camera"
        className="absolute top-1/2 right-24 w-24 md:w-32 opacity-90 transform scale-75"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6 }}
      />

      

      {/* Scroll bar indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-2 bg-[#fdd0c1] rounded-full"
      ></motion.div>
    </section>
  );
};
