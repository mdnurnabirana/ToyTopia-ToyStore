import Marquee from "react-fast-marquee";
import img1 from "../assets/FP01.png";
import img2 from "../assets/FP02.png";
import img3 from "../assets/FP03.png";
import img4 from "../assets/FP04.png";
import img5 from "../assets/FP05.png";
import img6 from "../assets/FP06.png";

const FeaturedProduct = () => {
  const products = [
    { img: img1, name: "Baby Shark" },
    { img: img2, name: "Smilee Demons" },
    { img: img3, name: "Cuddly Chimp" },
    { img: img4, name: "Cozy Fox" },
    { img: img5, name: "Turtle Toy" },
    { img: img6, name: "Cute Crocodile" },
  ];

  return (
    <div className="mt-20 sm:mt-10">
      <h2 className="text-center text-5xl font-bold text-primary mb-6">
        Featured Products
      </h2>

      <Marquee
        gradient={false}
        speed={40}
        pauseOnHover={true}
        className="overflow-hidden bg-primary"
      >
        {products.map((p, index) => (
          <div
            key={index}
            className="flex items-center gap-4 mx-8 py-4"
          >
            <img
              src={p.img}
              alt={p.name}
            />
            <h1 className="font-bold text-3xl text-primary">{p.name}</h1>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default FeaturedProduct;