import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import PopularToys from '../components/PopularToys';
import FeaturedProduct from '../components/FeaturedProduct';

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
      </main>
    </>
  );
};

export default HomeLayout;