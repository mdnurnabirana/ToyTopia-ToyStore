import { Suspense, useEffect, useState } from "react";
import Loading from "./Loading";
import ToysCard from "./ToysCard";

const PopularToys = () => {
  const [toyData, setToyData] = useState([]);

  useEffect(() => {
    fetch("./toys.json")
      .then((res) => res.json())
      .then((data) => setToyData(data));
  }, []);

  const newToyData = toyData.slice(0, 6);
  return (
    <div className="mt-10 sm:mt-20 max-w-11/12 mx-auto">
      <h1 className="text-center font-bold text-5xl mb-10">
        ToyTopia's Popluar Toys
      </h1>
      <Suspense fallback={<Loading></Loading>}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {
                newToyData.map((toy, index) => {
                    return <ToysCard key={index} toy={toy}></ToysCard>
                })
            }
        </div>
      </Suspense>
    </div>
  );
};

export default PopularToys;