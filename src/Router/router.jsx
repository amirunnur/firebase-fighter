import { createBrowserRouter,  } from "react-router";
import Mainlayout from "../Layout/Mainlayout";
import Home from "../Pages/Home";
import AboutUs from "../Pages/AboutUs";
import Profile from "../Pages/Profile";
import SignUp from "../Pages/SignUp";
import SignIn from "../Pages/SignIn";


export const router = createBrowserRouter([
    {
        path:'/',
        element:<Mainlayout></Mainlayout>,
        children:[{
            index:true,
            element:<Home></Home>,
        },
        {
            path:'/about',
            element:<AboutUs></AboutUs>
        },
        {
            path:'/profile',
            element:<Profile></Profile>
        },
        {
            path:'/signup',
            element:<SignUp></SignUp>
        },
        {
            path:'/signin',
            element:<SignIn></SignIn>
        }
    ]
    }
])