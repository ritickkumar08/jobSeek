import React from 'react';
import Header from '../components/header/Header';
import DreamJob from '../LandingPage/DreamJob';
import Companies from '../LandingPage/Companies';
import JobCategory from '../LandingPage/JobCategory';
import Working from '../LandingPage/Working';
import Testimonials from '../LandingPage/Testimonials';
import Subscribe from '../LandingPage/Subscribe';

const HomePage = () => {
  return (
    <div className='min-h-[100vh] bg-mine-shaft-900'>
      <Header/>
      <DreamJob/>
      <Companies/>
      <JobCategory/>
      <Working/>
      <Testimonials/>
      <Subscribe/>
    </div>
  );
}

export default HomePage;
