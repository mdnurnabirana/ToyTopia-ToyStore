import React from "react";
import { useLoaderData } from "react-router";
import ToysCard from "../components/ToysCard";

const AllApps = () => {
  const toyData = useLoaderData();
  console.log(toyData);
  return (
    <>
      <title>ToyTopia - All Apps</title>
      <div className="max-w-11/12 mx-auto mt-20 sm:mt-10">
        <h1 className="font-bold sm:text-5xl text-3xl text-center text-primary mb-10">
          All Trending Toys
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {toyData.map((toy, index) => {
            return <ToysCard key={index} toy={toy}></ToysCard>;
          })}
        </div>
      </div>
    </>
  );
};

export default AllApps;