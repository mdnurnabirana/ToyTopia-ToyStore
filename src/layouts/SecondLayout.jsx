import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';

const SecondLayout = () => {
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    );
};

export default SecondLayout;