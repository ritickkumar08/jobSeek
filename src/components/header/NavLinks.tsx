
import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'

function NavLinks() {
    const links = [
        {name:"Find Jobs", url:"find-jobs"},
        {name:"Find Talent", url:"find-talent"},
        {name:"Upload Jobs", url:"upload-jobs"},
        {name:"About Us", url:"about-us"}
    ]

    return (
        <ul className='flex w-[30vw] justify-around '>
            {
                links.map((link, index) => 
                <NavLink 
                    key={index} 
                    to={link.url} 
                    className={({ isActive }) =>isActive ? "text-blue-600 font-semibold border-t-2 border-t-white pt-1" : "text-gray-600"}
                >{link.name}</NavLink>)
            }
        </ul>
    )
}

export default NavLinks
