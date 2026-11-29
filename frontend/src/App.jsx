import React from 'react';
import Hero from './components/Hero/Hero';
import DarkVeil from './components/DarkVeil/DarkVeil'; 
import './components/DarkVeil/DarkVeil.css';
import TextType from './components/TextType/TextType';
import About from './components/About/About';
import Navbar from './components/Navbar/Navbar';
import RollingGallery from './components/RollingGallery/RollingGallery';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Projects from './components/Projects/Projects';

const App = () => {
  return (
    <div className="app-root">
      {/* Full-page veil (uses WebGL canvas) */}
      <DarkVeil hueShift={0} noiseIntensity={0.02} scanlineIntensity={0.05} speed={0.5} scanlineFrequency={0.02} warpAmount={0.05} />
      <Navbar/>
      <Hero />
      <TextType/>
      <Projects/>
      <About/>
      <Contact/>
      <Footer/>
    </div>
  );
};

export default App;
