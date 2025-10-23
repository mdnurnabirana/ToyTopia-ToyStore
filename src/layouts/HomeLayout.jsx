import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import PopularToys from "../components/PopularToys";
import FeaturedProduct from "../components/FeaturedProduct";
import FAQ from "../components/FAQ";
import { Suspense } from "react";
import Loading from "../components/Loading";
import Footer from "../components/Footer";

const HomeLayout = () => {
  return (
    <>
      <header className="bg-primary">
        <Navbar />
      </header>
      <main className="text-primary min-h-screen">
        <Banner />
        <Suspense fallback={<Loading />}>
          <PopularToys />
        </Suspense>
        <FeaturedProduct />
        <FAQ />
        <Footer />
      </main>
    </>
  );
};

export default HomeLayout;