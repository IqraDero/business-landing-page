import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaStar } from "react-icons/fa";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import client1 from "../assets/client1.jpg";
import client2 from "../assets/client2.jpg";
import client3 from "../assets/client3.jpg";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechNova",
    image: client1,
    review:
      "Outstanding service! The team delivered our website ahead of schedule with excellent quality.",
  },
  {
    name: "Michael Brown",
    role: "Startup Founder",
    image: client2,
    review:
      "Professional, creative, and highly responsive. Our business has grown significantly after the redesign.",
  },
  {
    name: "Emily Davis",
    role: "Marketing Manager",
    image: client3,
    review:
      "Amazing experience from start to finish. I highly recommend their services to anyone.",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
            What Our Clients Say
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We are trusted by startups, businesses, and enterprises worldwide.
          </p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-3xl shadow-lg p-8 h-full text-center hover:shadow-2xl transition duration-300">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-blue-100"
                />

                <div className="flex justify-center gap-1 mt-5 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                <p className="text-gray-600 italic mt-6 leading-7">
                  "{item.review}"
                </p>

                <h3 className="mt-6 text-xl font-bold text-gray-800">
                  {item.name}
                </h3>

                <p className="text-blue-600">{item.role}</p>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
};

export default Testimonials;