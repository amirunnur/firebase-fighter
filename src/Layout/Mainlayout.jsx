import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar';

const Mainlayout = () => {
    return (
        <>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </>
    );
};

export default Mainlayout;