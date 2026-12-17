import { Avatar, Rating } from '@mantine/core'
import React from 'react'
import { testimonials } from '../Data/Data'

function Testimonials() {
    return (
        <section className="mt-20 pb-10 px-4 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-mine-shaft-100 mb-3 tracking-tight">
                what <span className="text-chardonnay-400">user </span>felt about us?
                </h2>
                {/* <p className="text-base md:text-lg text-mine-shaft-300 max-w-xl mx-auto leading-relaxed">
                    Effortlessly navigate through the process and land to your dream job.
                </p> */}
            </div>

            <div className='flex justify-evenly'>
                {testimonials.map((testimonial, ind) => 
                    <div key={ind} className='flex flex-col gap-3 w-[23%] border border-chardonnay-400 px-2 py-3 rounded-md mt-10'>
                        <div className='flex gap-2 items-center'>
                            <Avatar className='h-12! w-12!' src="avatar1.png" alt="it's me" />
                            <div>
                                <p className='text-lg text-mine-shaft-200 font-semibold'>{testimonial.name}</p>
                                <Rating value={testimonial.rating} fractions={2} readOnly />;
                            </div>
                        </div>
                        <p className='text-xs text-mine-shaft-300 text-center'>
                            {testimonial.testimonial}
                        </p>
                    </div>
                )}
            </div>
            
        </section>
    )
}

export default Testimonials
