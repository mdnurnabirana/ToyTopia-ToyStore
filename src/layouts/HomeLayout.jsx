import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import PopularToys from '../components/PopularToys';
import FeaturedProduct from '../components/FeaturedProduct';
import FAQ from '../components/FAQ';

const HomeLayout = () => {
  return (
    <>
      <header className="bg-primary">
        <Navbar />
      </header>
      <main className="text-primary min-h-screen">
        <Banner />
        <PopularToys />
        <FeaturedProduct />
        <FAQ/>
      </main>
    </>
  );
};

export default HomeLayout;