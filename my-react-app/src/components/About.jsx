import React from "react";
const About = () => {
    return (
        <section id="about" className="about-section">
            <h2>About Me</h2>
            <p>I'm a passionate developer who loves turning ideas into functional, beautiful products. <br />
                I specialize in creating web interfaces using React, JavaScript, and modern tools.
            </p>
            <div className="skills">
                <div className="skill">React</div>
                <div className="skill">Next.js</div>
                <div className="skill">TailwindCSS</div>
                <div className="skill">JavaScript</div>
            </div>
        </section>
    );
};

export default About;