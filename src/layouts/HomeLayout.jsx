import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';

const HomeLayout = () => {
  return (
    <>
      <header className="bg-primary">
        <Navbar />
      </header>
      <main className="bg-secondary text-primary min-h-screen">
        {/* <Outlet /> */}
      </main>
    </>
  );
};

export default HomeLayout;