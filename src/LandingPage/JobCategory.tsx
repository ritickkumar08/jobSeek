import React from 'react';
import { jobCategory } from '../Data/Data';
import { Carousel } from '@mantine/carousel';

function JobCategory() {
  return (
    <section className="mt-20 pb-10 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-mine-shaft-100 mb-3 tracking-tight">
          Browse <span className="text-chardonnay-400">Job</span> Categories
        </h2>
        <p className="text-base md:text-lg text-mine-shaft-300 max-w-xl mx-auto leading-relaxed">
          Explore diverse job opportunities tailored to your skills. Start your career journey today.
        </p>
      </div>

      {/* Carousel */}
      <Carousel
        slideSize={{ base: '85%', sm: '45%', md: '25%' }}
        slideGap="md"
        controlsOffset="xs"
        controlSize={32}
        withControls
        withIndicators={false}
        classNames={{
          control:
            'bg-mine-shaft-900 border-mine-shaft-700 text-chardonnay-400 hover:bg-chardonnay-400 hover:text-mine-shaft-950 transition-colors',
        }}
      >
        {jobCategory.map((category, ind) => (
          <Carousel.Slide key={category.name || ind} className="py-2">
            <div className="group flex flex-col items-center justify-between h-full w-full p-6 text-center rounded-xl bg-mine-shaft-900/60 border border-mine-shaft-800 hover:border-chardonnay-400/70 hover:bg-mine-shaft-900 shadow-sm hover:shadow-lg hover:shadow-chardonnay-500/10 transition-all duration-300 cursor-pointer">
              
              {/* Icon */}
              <div className="p-3.5 rounded-full bg-chardonnay-400/15 border border-chardonnay-400/30 group-hover:bg-chardonnay-400 group-hover:scale-110 transition-all duration-300 mb-4">
                <img
                  className="h-9 w-9 object-contain"
                  src={`/Category/${category.name}.png`}
                  alt={category.name}
                />
              </div>

              {/* Title & Description */}
              <div className="space-y-1.5 mb-4">
                <h3 className="text-mine-shaft-100 text-lg font-semibold group-hover:text-chardonnay-300 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-mine-shaft-300 line-clamp-2 leading-snug">
                  {category.desc}
                </p>
              </div>

              {/* Job Count Pill */}
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-chardonnay-400/10 text-chardonnay-300 border border-chardonnay-400/20">
                {category.jobs} new jobs posted
              </span>
            </div>
          </Carousel.Slide>
        ))}
      </Carousel>
    </section>
  );
}

export default JobCategory;