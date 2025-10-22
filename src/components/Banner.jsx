import slider1 from "../assets/slider1.png";
import slider2 from "../assets/slider2.png";
import slider3 from "../assets/slider3.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Banner = () => {
  const slides = [
    {
      image: slider1,
      title: "Fun Has Unlimited Opportunities with Toy Topia",
      desc: "A large selection of safe, fun-filled toys for both boys and girls.",
    },
    {
      image: slider2,
      title: "Playtime Perfection: Unleash Your Inner Child!",
      desc: "An ideal playing companion for children of all ages.",
    },
    {
      image: slider3,
      title: "A World of Wonder Awaits: Explore Our Toys!",
      desc: "Incredible toys that will astonish and delight children of all ages.",
    },
  ];

  return (
    <div className="bg-secondary">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative flex flex-col justify-center px-6 sm:px-10 lg:px-20 min-h-[70vh] bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-white/70 sm:bg-transparent"></div>

              <div
                className="relative z-10 flex flex-col 
                           items-center sm:items-start justify-center 
                           text-center sm:text-left 
                           max-w-2xl mx-auto sm:mx-0"
              >
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-primary leading-tight drop-shadow-sm">
                  {slide.title}
                </h1>
                <p className="text-base sm:text-lg lg:text-xl mb-6 text-secondary max-w-md">
                  {slide.desc}
                </p>

                <button
                  className="btn-secondary font-semibold py-2 px-8 rounded-full transition-all duration-300 hover:bg-[var(--color-btn-primary)] hover:scale-105 hover:shadow-md"
                >
                  Shop Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;