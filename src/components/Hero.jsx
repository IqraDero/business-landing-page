import { motion } from "framer-motion";
import heroImage from "../assets/hero-image.avif"; 

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-r from-blue-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
            🚀 Innovative Digital Solutions
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
            Build Your Business With
            <span className="text-blue-600"> Modern Technology</span>
          </h1>

          <p className="text-gray-600 mt-6 text-lg leading-relaxed">
            We help startups and businesses create beautiful, responsive,
            and high-performance websites using the latest web technologies.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition">
              Get Started
            </button>

            <button className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg transition">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src={heroImage}
            alt="Team Working"
            className="rounded-3xl shadow-3xl w-full max-w-lg object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;