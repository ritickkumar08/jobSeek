import React from 'react';
import Header from '../components/header/Header';
import DreamJob from '../LandingPage/DreamJob';
import Companies from '../LandingPage/Companies';

const HomePage = () => {
  return (
    <div className='min-h-[100vh] bg-mine-shaft-900'>
      <Header/>
      <DreamJob/>
      <Companies/>
    </div>
  );
}

export default HomePage;
