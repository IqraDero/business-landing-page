import { motion } from "framer-motion";
import { FaUsers, FaLaptopCode, FaAward } from "react-icons/fa";
import aboutImage from "../assets/about-image.jpg";

const About = () => {
  const stats = [
    {
      icon: <FaUsers className="text-4xl text-blue-600" />,
      number: "500+",
      title: "Happy Clients",
    },
    {
      icon: <FaLaptopCode className="text-4xl text-blue-600" />,
      number: "100+",
      title: "Projects Completed",
    },
    {
      icon: <FaAward className="text-4xl text-blue-600" />,
      number: "5+",
      title: "Years Experience",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white">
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
            About Our Company
          </h2>

          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            We help businesses build powerful digital experiences using modern
            web technologies. Our mission is to deliver beautiful,
            responsive, and high-performing applications.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mt-16">

          {/* Image */}
          <motion.img
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            src={aboutImage}
            alt="About Us"
            className="rounded-3xl shadow-xl"
          />

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-800">
              Creating Digital Solutions That Drive Success
            </h3>

            <p className="mt-6 text-gray-600 leading-8">
              Our team specializes in creating scalable, responsive, and
              user-friendly web applications. We combine creativity,
              innovation, and modern technologies to deliver exceptional
              digital products for startups and enterprises.
            </p>

            <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition">
              Learn More
            </button>
          </motion.div>

        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition"
            >
              <div className="flex justify-center mb-4">
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold text-gray-800">
                {item.number}
              </h3>

              <p className="mt-2 text-gray-600">
                {item.title}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;