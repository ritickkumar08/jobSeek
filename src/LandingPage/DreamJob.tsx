import React from 'react'

import { Avatar, TextInput } from '@mantine/core'
//icons
import { IconSearch } from '@tabler/icons-react';

function DreamJob() {
    return (
        <div className='flex px-20 items-center mt-10 h-[80vh]'>
            {/* the left section */}
            <section className='flex flex-col w-[45%]  gap-2'>
                <h1 className='text-7xl font-bold text-white leading-tight'>
                    Find your <span className='text-chardonnay-600'>dream job</span> with us.
                </h1>
                <p className='text-lg text-mine-shaft-200'>
                    Your career is more than a job, it's your next chapter.
                    Discover the opportunity made for you.      
                </p>
                <div className='flex gap-3 mt-6'>
                    <TextInput
                        variant='unstyled'
                        className='bg-mine-shaft-800 rounded-md p-1 px-2 text-mine-shaft-500 [&_input]:text-mine-shaft-100!'
                        label="Job Title"
                        placeholder="Software developer.."
                    /><TextInput
                        variant='unstyled'
                        className='bg-mine-shaft-800 rounded-md p-1 px-2 text-mine-shaft-500 [&_input]:text-mine-shaft-100!'
                        label="Job type"
                        placeholder="Full Time"
                    />
                    <div className='flex items-center justify-center bg-chardonnay-500 rounded-md p-1 px-2 text-mine-shaft-500 w-20 cursor-pointer'>
                        <IconSearch stroke={3} className='h-[75%] w-[65%] text-white'/>
                    </div>
                </div>
            </section>

            {/* right image section */}
            <section className='w-[55%] flex items-center justify-center '>
                <div className='w-[30rem] relative'>
                    <img src="/Boy.png" alt="" className='h-full'/>
                    <div className='absolute -right-10 top-[50%] w-fit border-chardonnay-500 border rounded-md p-2 backdrop-blur-md'>
                        <div className='text-center mb-1 text-sm text-mine-shaft-100'>10k+ got job</div>
                        <Avatar.Group>
                            <Avatar src="avatar.png" />
                            <Avatar src="avatar1.png" />
                            <Avatar src="avatar3.png" />
                            <Avatar>+9k</Avatar>
                        </Avatar.Group>
                    </div>
                    <div className='absolute -left-15 top-[70%] w-fit border-chardonnay-500 border rounded-md p-2 backdrop-blur-md'>
                        <div className='flex gap-2 items-center'>
                            <div className='w-12 p-1 bg-mine-shaft-800 rounded-md'>
                                <img src="Icons/Google.png" alt="" />
                            </div>
                            <div className='text-sm text-mine-shaft-100'>
                                <div>Software Engineer</div>
                                <div className='text-mine-shaft-300 text-xs'>Bengaluru</div>
                            </div>
                        </div>
                        <div className='flex gap-2 text-mine-shaft-200 text-[10px] justify-between'>
                            <span>1 day ago</span>
                            <span>120+ applicants</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default DreamJob
