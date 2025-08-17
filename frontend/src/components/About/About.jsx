import React from 'react';
import './About.css'; 
import profilePic from '../../assets/me.jpeg';
import theme from '../../assets/theme.png';
import RollingGallery from '../RollingGallery/RollingGallery';
  


const About = () => {
  return (
    <div id='about' className="about">
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme} alt="" />
        </div>
        <div className="about-sections">
          <div className="about-left">
            <img src={profilePic} alt="" />
            <div className="about-para">
              <p>I’m an undergraduate at IIT (ISM) Dhanbad who loves tackling problems — whether it’s breaking down a tricky algorithm in competitive programming or building a web app that feels intuitive to use. Over time, I’ve built a strong foundation in data structures, algorithms, and full-stack development, combining creativity with technical depth to bring ideas to life. For me, coding isn’t just a skill — it’s my way of thinking, creating, and continuously learning every single day.</p>
            </div>
          </div>
          <div className="about-right">
            <div id='skills' className="about-skills">
              <h1>SKILLS</h1>
              <img src={theme} alt="" />
              <RollingGallery autoplay={false} pauseOnHover={true} />
            </div>
          </div>
        </div>
    </div>
  )
}

export default About;