import { motion } from "framer-motion";
import {
  FaBolt,
  FaShieldAlt,
  FaClock,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    icon: <FaBolt />,
    title: "Fast Performance",
    description:
      "Optimized websites that load quickly and provide an excellent user experience.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Solutions",
    description:
      "Built with security best practices to keep your data safe and protected.",
  },
  {
    icon: <FaClock />,
    title: "On-Time Delivery",
    description:
      "We value your time and deliver projects within agreed timelines.",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    description:
      "Our dedicated team is always available to assist you whenever needed.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-gray-800">
            Why Choose Us?
          </h2>

          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            We combine creativity, innovation, and technology to deliver
            exceptional digital experiences for businesses of all sizes.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl shadow-md p-8 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl text-blue-600 flex justify-center mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold text-gray-800">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;