import React from 'react';
import './About.css'; 
import profilePic from '../../assets/me.jpeg';
import theme from '../../assets/theme.png';
import RollingGallery from '../RollingGallery/RollingGallery';
  


const About = () => {
  return (
    <div className="about">
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme} alt="" />
        </div>
        <div className="about-sections">
          <div className="about-left">
            <img src={profilePic} alt="" />
            <div className="about-para">
              <p>I’m someone who loves solving problems — whether it’s cracking a tricky algorithm in competitive programming or building a web app that feels effortless to use. Over time, I’ve built a solid foundation in data structures, algorithms, and full-stack development, blending creativity with technical skill to bring ideas to life. For me, coding isn’t just work — it’s how I think, create, and keep learning every single day.</p>
            </div>
          </div>
          <div className="about-right">
            <div className="about-skills">
              <h1>SKILLS</h1>
              <RollingGallery autoplay={true} pauseOnHover={true} />
            </div>
          </div>
        </div>
    </div>
  )
}

export default About;