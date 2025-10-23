import { useLoaderData, useParams } from "react-router";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import ToysCard from "../components/ToysCard";
import { toast } from "react-toastify";
import { useState } from "react";
import NotFound from "../components/NotFound";

const ToyDetail = () => {
  const { id } = useParams();
  const toyData = useLoaderData();

  const toy = toyData.find((toy) => toy.toyId == id);

  if (!toy)
    return <NotFound></NotFound>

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

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      toast.error("Please fill out all fields");
      return;
    }
    toast.success(`Thank you ${name}! You can try "${toyName}" now.`);
    setName("");
    setEmail("");
  };

  const relatedToys = toyData.filter(
    (t) => t.subCategory === subCategory && t.toyId !== toy.toyId
  );

  return (
    <>
      <title>ToyTopia - {toyName}</title>

      <section className="max-w-11/12 mx-auto bg-primary text-primary rounded-xl shadow-lg p-6 mt-10 grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-8">
        <div className="col-span-1 flex justify-center items-center md:items-start">
          <img
            src={pictureURL}
            alt={toyName}
            className="object-cover w-full h-full rounded-xl hover:scale-105 transition-transform"
          />
        </div>

        <div className="col-span-2 flex flex-col justify-between space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-secondary mt-2 sm:mt-0">{toyName}</h1>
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

      <div className="p-3 sm:p-0">
        <div className="max-w-2xl mx-auto mt-8 bg-secondary rounded-lg p-6 text-primary shadow-xl">
          <h2 className="text-xl font-semibold mb-3">Try This Toy</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block font-semibold mb-1">Name:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2 rounded border border-primary bg-primary text-secondary"
                placeholder="Your Name"
                required
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 rounded border border-primary bg-primary text-secondary"
                placeholder="Your Email"
                required
              />
            </div>
            <button
              type="submit"
              className="btn-primary w-full py-2 rounded font-semibold hover:bg-primary/80 transition"
            >
              Try Now
            </button>
          </form>
        </div>
      </div>
      {relatedToys.length > 0 && (
        <section className="max-w-11/12 mx-auto mt-15">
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
