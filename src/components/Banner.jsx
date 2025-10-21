import banner1 from "../assets/Banner1.png";
import banner2 from "../assets/Banner2.png";
import banner3 from "../assets/Banner3.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Banner = () => {
  return (
    <div className="bg-secondary py-4 sm:py-0">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="max-w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 items-center">
            <div className="space-y-3 text-center md:text-left">
              <h1 className="text-3xl md:text-5xl font-bold text-primary">
                Fun Has Unlimited Opportunities
              </h1>
              <p className="text-gray-700">
                Discover exciting toys that spark creativity and endless joy.
              </p>
              <button className="btn btn-primary px-6 py-2 rounded-lg mt-2 font-semibold">
                Shop Now
              </button>
            </div>
            <img
              className="w-full h-80 md:h-96 object-contain rounded-lg"
              src={banner1}
              alt="Toy Banner 1"
            />
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="max-w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 items-center ">
            <div className="space-y-3 text-center md:text-left">
              <h1 className="text-3xl md:text-5xl font-bold text-primary">
                Explore the Trending Toys
              </h1>
              <p className="text-gray-700">
                From action figures to puzzles — find what every child dreams
                of!
              </p>
              <button className="btn btn-primary px-6 py-2 rounded-lg mt-2 font-semibold">
                Shop Now
              </button>
            </div>
            <img
              className="w-full h-80 md:h-96 object-cover rounded-lg"
              src={banner2}
              alt="Toy Banner 2"
            />
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="max-w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 items-center">
            <div className="space-y-3 text-center md:text-left">
              <h1 className="text-3xl md:text-5xl font-bold text-primary">
                Bring Joy to Every Home
              </h1>
              <p className="text-gray-700">
                Quality toys designed to inspire imagination and fun learning.
              </p>
              <button className="btn btn-primary px-6 py-2 rounded-lg mt-2 font-semibold">
                Shop Now
              </button>
            </div>
            <img
              className="w-full h-80 md:h-96 object-cover rounded-lg"
              src={banner3}
              alt="Toy Banner 3"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;