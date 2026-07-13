import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              BusinessPro
            </h2>

            <p className="mt-4 leading-7">
              We build responsive, modern, and high-performing websites
              that help businesses grow in the digital world.
            </p>

            <div className="flex gap-4 mt-6">

              <a
                href="#"
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition"
              >
                <FaLinkedinIn />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <a href="#home" className="hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-white">
                  About
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-white">
                  Services
                </a>
              </li>

              <li>
                <a href="#faq" className="hover:text-white">
                  FAQ
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>

            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Services
            </h3>

            <ul className="space-y-3">
              <li>Web Development</li>
              <li>UI/UX Design</li>
              <li>SEO Optimization</li>
              <li>Mobile Apps</li>
              <li>Cloud Solutions</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Contact Info
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-blue-500" />
                <span>info@businesspro.com</span>
              </div>

              <div className="flex items-center gap-3">
                <FaPhone className="text-blue-500" />
                <span>+92 234 567 890</span>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-blue-500 mt-1" />
                <span>Hyderabad, Pakistan</span>
              </div>

            </div>
          </div>

        </div>

        <hr className="border-gray-700 my-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">

          <p>
            © {new Date().getFullYear()} BusinessPro. All rights reserved.
          </p>

          <p>
            Built with ❤️ using React & Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;