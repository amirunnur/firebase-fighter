import React from 'react';
import { NavLink } from 'react-router';

const MyLink = ({to,children,className}) => {
    return (
        <div>
            <NavLink to={to} className={({isActive})=>(isActive ? 'text-violet-500' : `${className}`)}>{children}</NavLink>
        </div>
    );
};

export default MyLink;