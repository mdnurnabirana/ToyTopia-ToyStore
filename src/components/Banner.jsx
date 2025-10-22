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
    <div className="bg-secondary py-6 sm:py-0">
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
              className="relative flex flex-col justify-center px-6 sm:px-10 lg:px-20 min-h-[80vh] bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="max-w-2xl text-left">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-primary">
                  {slide.title}
                </h1>
                <p className="text-lg sm:text-xl mb-6 text-secondary">
                  {slide.desc}
                </p>
                <button className="btn-secondary text-white font-semibold py-2 px-6 rounded-full hover:btn-primary hover:cursor-pointer transition-all">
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