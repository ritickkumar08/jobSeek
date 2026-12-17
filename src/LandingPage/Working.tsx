import React from 'react'
import { work } from '../Data/Data'
import { Avatar } from '@mantine/core'

function Working() {
    console.log(work)
    return (
        <section className="mt-20 pb-10 px-4 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-mine-shaft-100 mb-3 tracking-tight">
                How it <span className="text-chardonnay-400">work's</span>
                </h2>
                <p className="text-base md:text-lg text-mine-shaft-300 max-w-xl mx-auto leading-relaxed">
                    Effortlessly navigate through the process and land to your dream job.
                </p>
            </div>
            
            <div className='flex px-16 justify-between items-center'>
                <div className='relative'>
                    <img className='w-[30rem]' src="/Working/Girl.png" alt="" />
                    <div className='absolute top-12 -right-2 w-36 flex flex-col items-center gap-1 border border-chardonnay-400 rounded-lg py-3 px-1 backdrop-blur-xl'>
                        <Avatar className='h-16! w-16!' src="avatar1.png" alt="it's me" />
                        <p className='text-sm font-semibold text-mine-shaft-200 text-center'>Complete Your Profile</p>
                        <p className='text-xs text-mine-shaft-100'>70% completed</p>
                    </div>
                </div>
                <div className='flex flex-col gap-10'>
                    {work.map((wr, ind) =>  
                        <div key={ind} className='flex items-center gap-4'>
                            <div className='p-2 bg-chardonnay-300 rounded-md'>
                                <img className='h-16' src={`/Working/${wr.name}.png`} alt={wr.name}/>
                            </div>

                            <div className='text-mine-shaft-200'>
                                <p className='text-2xl font-semibold'>{wr.name}</p>
                                <p className=''>{wr.desc}</p>
                            </div>
                        </div>
                    )}
                 </div>
            </div>

            
        </section>
    )
}

export default Working
