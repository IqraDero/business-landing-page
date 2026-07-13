import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "What services do you provide?",
    answer:
      "We provide web development, UI/UX design, mobile app development, cloud solutions, SEO optimization, and digital marketing services tailored to your business needs.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Project timelines depend on the scope and complexity. Most business websites are completed within 2–6 weeks.",
  },
  {
    question: "Do you provide support after project completion?",
    answer:
      "Yes. We offer maintenance, updates, bug fixes, and technical support after the project is delivered.",
  },
  {
    question: "Can I request custom features?",
    answer:
      "Absolutely. Every project is customized based on your business requirements and goals.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply contact us through the contact form below. We'll discuss your project and provide a free consultation.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Find answers to the most common questions about our services.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center gap-4 p-5 text-left hover:bg-gray-50 transition"
              >
                <span className="flex-1 pr-4 font-semibold text-base sm:text-lg text-gray-800 break-words">
                  {faq.question}
                </span>

                <motion.div className="flex-shrink-0"
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <FaChevronDown className="text-blue-600 text-lg flex-shrink-0" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-gray-600 leading-7 text-sm sm:text-base">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;