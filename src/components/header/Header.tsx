import React from 'react'
import { IconTelescope } from '@tabler/icons-react';
import { IconBellRinging } from '@tabler/icons-react';
import { IconSettings } from '@tabler/icons-react';
import { Avatar, Indicator } from '@mantine/core';
import NavLinks from './NavLinks';
// import { NavLink } from 'react-router-dom';

function Header() {
    return (
        <div className="w-full bg-mine-shaft-950 h-25 text-white flex justify-between px-10 items-center font-['Redaction_20',serif]">
            <div className='flex gap-2 items-end'>
                <span><IconTelescope stroke={3} className='h-10 w-10 text-chardonnay-500'/></span>
                <h1 className='text-3xl font-bold text bg-linear-to-r from-chardonnay-500 to-purple-500 bg-clip-text text-transparent'>KudosHire</h1>
            </div>
            <div>
                <NavLinks/>
            </div>
            <div>
                {/* location */}
            </div>
            <div className='flex gap-2 w-[15vw] justify-around items-center'>
                <div className='relative p-2 rounded-lg bg-mine-shaft-800 '>
                    <Indicator color="orange" size={8} processing position='top-end' className='' offset={-5}>
                        <IconBellRinging stroke={2} className='size-5'/>
                    </Indicator>
                </div>
                <div className='flex items-center gap-2.5'>
                    <div>
                        <p className='text-xl '>Ritick</p>
                    </div>
                    <Avatar.Group>
                        <Avatar radius="xl" size={30} src='avatar.png'/>
                        {/* <Avatar src={null} alt="no image here" /> */}
                        {/* <Avatar src="image.png" className=''/> */}
                        {/* <Avatar src="image.png" />
                        <Avatar src="image.png" /> */}
                    </Avatar.Group>
                </div>
                <div>
                    <IconSettings stroke={2} className='size-7'/>
                </div>
            </div>
        </div>
    )
}

export default Header
