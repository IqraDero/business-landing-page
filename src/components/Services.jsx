import { motion } from "framer-motion";
import {
  FaCode,
  FaPaintBrush,
  FaMobileAlt,
  FaSearch,
  FaRocket,
  FaCloud,
} from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Web Development",
    description:
      "We build responsive and high-performance websites using modern technologies.",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI/UX Design",
    description:
      "Beautiful, user-friendly interfaces designed to improve user experience.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile Apps",
    description:
      "Cross-platform mobile applications for Android and iOS.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Optimization",
    description:
      "Improve your website's visibility and reach more customers online.",
  },
  {
    icon: <FaRocket />,
    title: "Digital Marketing",
    description:
      "Grow your business with effective online marketing strategies.",
  },
  {
    icon: <FaCloud />,
    title: "Cloud Solutions",
    description:
      "Secure, scalable cloud infrastructure for modern businesses.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-gray-800">
            Our Services
          </h2>

          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            We provide complete digital solutions to help businesses grow and
            succeed in today's competitive world.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl text-blue-600 mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold text-gray-800">
                {service.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {service.description}
              </p>

              <button className="mt-6 text-blue-600 font-semibold hover:text-blue-800">
                Learn More →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;