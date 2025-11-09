import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import axios from "axios";
import BG from "./assets/BG.svg";
import footerLeft from "./assets/footerbvector.svg";
import footerRight from "./assets/footeruvector.svg";
import line from "./assets/line-1.svg";
import { Navbar } from "./Navbar";

export const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        data
      );

      // 👇 Log full API response for debugging
      console.log("Full Response:", response);
      console.log("Response Data:", response.data);

      if (response.status === 200 || response.status === 201) {
        setSuccessMessage("Form Submitted ✅");
        reset();
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSuccessMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="relative min-h-screen bg-[#fff5f2] overflow-hidden flex flex-col justify-center"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: "cover",
      }}
    >
     

      {/* Decorative Patterns */}
      <motion.img
        src={footerLeft}
        alt="Decoration Left"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="absolute bottom-0 left-0 w-72 md:w-[350px] opacity-80"
      />
      <motion.img
        src={footerRight}
        alt="Decoration Right"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="absolute top-0 right-0 w-72 md:w-[350px] opacity-80"
      />

      {/* Main Content */}
      <div className="relative container mx-auto flex flex-col md:flex-row justify-between items-center px-8 md:px-20 py-24 gap-12">
        {/* Left Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 text-[#252729] font-[Instrument Sans] font-normalw-[600px] justify-start text-black text-2xl font-normal font-['Instrument_Sans']"
        >
          <p className="text-lg md:text-md leading-relaxed">
            Whether you have an idea, a question, or simply want to explore how
            V can work together, V’re just a message away.
            <br />
            Let’s catch up over coffee.
            <br />
            Great stories always begin with a good conversation.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2"
        >
          <h2 className="text-3xl md:text-4xl font-[Halant] text-center text-[#252729] font-extralight">
            Join the Story
          </h2>
          <p className="text-center text-[#252729] font-[Instrument Sans] mt-2">
            Ready to bring your vision to life? Let’s talk.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 flex flex-col gap-4"
          >
            {/* Name Input */}
            <input
              {...register("name", { required: "Name is required" })}
              placeholder="Your name*"
              className="bg-white border border-gray-200 rounded-md px-4 py-2 text-sm md:text-base focus:ring-2 focus:ring-[#f15d2b] outline-none"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}

            {/* Email Input */}
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
              type="email"
              placeholder="Your email*"
              className=" bg-white border border-gray-200 rounded-md px-4 py-2 text-sm md:text-base focus:ring-2 focus:ring-[#f15d2b] outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}

            {/* Phone Input */}
            <input
              {...register("phone")}
              placeholder="Phone"
              className="bg-white border border-gray-200 rounded-md px-4 py-2 text-sm md:text-base focus:ring-2 focus:ring-[#f15d2b] outline-none"
            />

            {/* Message Input */}
            <textarea
              {...register("message", { required: "Message is required" })}
              placeholder="Your message*"
              rows="4"
              className="bg-white border border-gray-200 rounded-md px-4 py-2 text-sm md:text-base focus:ring-2 focus:ring-[#f15d2b] outline-none resize-none"
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm">{errors.message.message}</p>
            )}

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className={`bg-[#f15d2b] text-white py-2 px-6 rounded-full shadow-md hover:bg-[#e04c1e] transition ${
                loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Submitting..." : "Submit"}
            </motion.button>
          </form>

          {/* Success Message */}
          {successMessage && (
            <p className="text-center text-green-600 mt-4">{successMessage}</p>
          )}

          {/* Contact Info */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <p className="text-[#f15d2b] font-[Halant] font-bold text-sm">
              vernita@varnanfilms.co.in
            </p>
            <img src={line} alt="line" className="w-px h-6" />
            <p className="text-[#f15d2b] font-[Halant] font-bold text-sm">
              +91 98736 84567
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-2 bg-[#fdd0c1] rounded-full"
      ></motion.div>
    </section>
  );
};
