import React from "react";

const Main = () => {
  
  return (
    <section id="home" className="main-section">
    <div className="main-content">
      <h2>Hello, I'm <span className="highlight">Blaq_pheelz</span></h2>
      <h3>Frontend Developer - React Enthusiast - UI/UX Explorer</h3>
      <p>I’m a passionate Frontend Developer<br />
        Specializing in React and Vanilla JavaScript, I focus on building modern, <br />responsive interfaces that blend performance with creativity.<br />
        From pixel-perfect UI design to seamless animations and smooth user interactions, <br />I bring life to web projects that not only <br />look great but feel effortless to use..</p>
      <button className="btn">Explore My Works</button>
    </div>
    <img src="robot.jpg" alt="profile" className="profile-pic"/>
  </section>

  );
};

export default Main;