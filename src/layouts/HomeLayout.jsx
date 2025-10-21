import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';

const HomeLayout = () => {
  return (
    <>
      <header className="bg-primary">
        <Navbar />
      </header>
      <main className="text-primary min-h-screen">
        <Banner />
        {/* <Outlet /> */}
      </main>
    </>
  );
};

export default HomeLayout;