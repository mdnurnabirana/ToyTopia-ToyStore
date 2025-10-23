import { useLoaderData, useParams, Link } from "react-router";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import ToysCard from "../components/ToysCard";

const ToyDetail = () => {
  const { id } = useParams();
  const toyData = useLoaderData();

  const toy = toyData.find((toy) => toy.toyId == id);

  if (!toy)
    return <p className="text-secondary text-center mt-10">Toy not found!</p>;

  const {
    toyName,
    sellerName,
    sellerEmail,
    price,
    rating,
    availableQuantity,
    description,
    pictureURL,
    subCategory,
  } = toy;

  const relatedToys = toyData.filter(
    (t) => t.subCategory === subCategory && t.toyId !== toy.toyId
  );

  return (
    <>
      <title>ToyTopia - Toy Detail</title>

      <section className="max-w-11/12 mx-auto bg-primary text-primary rounded-xl shadow-lg p-6 mt-10 grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-8">
        <div className="col-span-1 flex justify-center items-center md:items-start">
          <img
            src={pictureURL}
            alt={toyName}
            className="rounded-xl hover:scale-105 transition-transform"
          />
        </div>

        <div className="col-span-2 flex flex-col justify-between space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-secondary">{toyName}</h1>
            <span className="bg-secondary text-primary font-semibold px-4 py-1 rounded-full">
              {subCategory}
            </span>
          </div>

          <div className="flex items-center gap-2 text-yellow-400">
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
            <span className="text-secondary ml-2 font-semibold">
              {rating} / 5
            </span>
          </div>

          <div className="flex items-center gap-6 mt-2">
            <p className="text-2xl font-bold text-secondary">
              ${price.toFixed(2)}
            </p>
            <p
              className={`px-4 py-1 rounded-full font-semibold ${
                availableQuantity === 0
                  ? "bg-red-600/50 text-secondary"
                  : availableQuantity < 10
                  ? "btn-secondary text-secondary"
                  : "btn-primary text-secondary"
              }`}
            >
              {availableQuantity === 0
                ? "Out of Stock"
                : availableQuantity < 10
                ? "Low Stock"
                : "In Stock"}
            </p>
          </div>

          <div className="space-y-1 text-secondary">
            <p>
              <span className="font-semibold">Seller:</span> {sellerName}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {sellerEmail}
            </p>
          </div>

          <div className="text-secondary">
            <h2 className="text-xl font-semibold mb-2">Description:</h2>
            <p>{description}</p>
          </div>
        </div>
      </section>

      {relatedToys.length > 0 && (
        <section className="max-w-11/12 mx-auto mt-16">
          <h2 className="text-2xl font-bold text-secondary mb-6">
            Related Toys
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {relatedToys.map((t) => (
              <ToysCard key={t.toyId} toy={t} />
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default ToyDetail;
