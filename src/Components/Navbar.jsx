import React from 'react';
import logo from '../assets/firebase-logo.png'
import MyContainer from './MyContainer';
import { Link, NavLink } from 'react-router';
import MyLink from './MyLink';

const Navbar = () => {
    return (
       
                <div className="bg-slate-100 py-2   ">
                <MyContainer className="flex items-center justify-between ">
                     
               <figure>
                 <img src={logo} className="w-[55px]" />
               </figure>

               <ul className='flex items-center gap-4 text-black font-semibold'>
                <li>
                    <MyLink to={'/'}>Home</MyLink>
                    
                </li>
                <li>
                    <MyLink to={'about'}>AboutUs</MyLink>
                </li>
                <li>
                   <MyLink to={'profile'}>Profile</MyLink>
                </li>
               </ul>

               <button className='btn bg-violet-500 border-none'>
                <Link to={'/signin'}>Sign in</Link></button>
                </MyContainer>

               </div>
               
       
    );
};

export default Navbar;