import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { Link } from "react-router";

const ToysCard = ({ toy }) => {
  const {
    toyId,
    toyName,
    price,
    description,
    pictureURL,
    availableQuantity,
    rating,
    subCategory,
  } = toy;

  // const previewWords = 15;
  // const words = description.split(" ");
  // const preview =
  //   words.length > previewWords
  //     ? words.slice(0, previewWords).join(" ") + "..."
  //     : description;

  return (
    <div className="bg-primary rounded-lg shadow-md p-4 relative">
      <p className="absolute right-6 top-6 bg-primary px-3 py-1 rounded-full font-semibold text-secondary animate-pulse">
        {subCategory}
      </p>

      <p>
        {availableQuantity === 0 ? (
          <span className="bg-red-600/50 px-3 py-1 rounded-full absolute left-6 top-6 font-semibold text-secondary">
            Stock Out
          </span>
        ) : availableQuantity < 10 ? (
          <span className="btn-secondary px-3 py-1 rounded-full absolute left-6 top-6 font-semibold text-secondary">
            Low Stock
          </span>
        ) : (
          <span className="btn-primary px-3 py-1 rounded-full absolute left-6 top-6 font-semibold text-secondary">
            In Stock
          </span>
        )}
      </p>

      <img src={pictureURL} alt={toyName} className="rounded-xl" />

      <div className="flex justify-between mt-4">
        <h1 className="font-bold text-2xl">{toyName}</h1>
        <p className="btn-secondary font-semibold px-3 sm:px-4 py-1 rounded-full">
          Quantity: {availableQuantity}
        </p>
      </div>

      <p className="font-semibold mt-2">
        Price: $<span>{price}</span>
      </p>

      <p className="font-regular text-secondary text-sm mt-2 line-clamp-1">
        {description}
      </p>

      <div className="flex justify-between items-center mt-4">
        <div className="flex mt-2 text-yellow-400">
          {[0, 1, 2, 3, 4].map((i) =>
            rating > i ? (
              rating - i >= 1 ? (
                <FaStar key={i} />
              ) : (
                <FaStarHalfAlt key={i} />
              )
            ) : (
              <FaRegStar key={i} />
            )
          )}
        </div>
        <button className="font-semibold btn-primary px-3 py-1 rounded-full">
          <Link to={`/private/toy-detail/${toyId}`} className=" text-secondary">
            View More
          </Link>
        </button>
      </div>
    </div>
  );
};

export default ToysCard;
