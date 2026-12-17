import React from 'react'
import MarqueeModule from "react-fast-marquee";
const Marquee = (MarqueeModule as any).default ?? MarqueeModule;
import { companies } from '../Data/Data'

function Companies() {
    
    return (
        <div className='mt-20 pb-5'>
            <h2 className="text-4xl text-center mb-8">
                Trusted by <span className="text-chardonnay-400">1000+</span> companies.
            </h2>            
            <Marquee pauseOnHover speed={40} gradient gradientWidth={40}>
                {companies.map((company) => (
                <div key={company} className="mx-4 flex items-center py-1 hover:bg-mine-shaft-700 px-2 rounded-md">
                    <img
                    src={`/Companies/${company}.png`}
                    alt={company}
                    className="h-14 w-auto object-contain"
                    />
                </div>
                ))}
            </Marquee>
        </div>
    )
}

export default Companies
