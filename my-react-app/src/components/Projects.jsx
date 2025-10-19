import React from "react";

const projects = [
    { title: "Task Manager", desc: "A React task tracking app with filters", img: "task.jpg" },
    { title: "Portfolio Site", desc: "Personal portfolio built with Next.js", img: "port.jpg" },
    { title: "Weather App", desc: "Weather app using OpenWeather API", img: "wed.jpg" },   
];

const Projects = () => {
    return (
        <section id="projects" className="projects-section">
            <h2>Projects</h2>
            <div className="projects-grid">
                {projects.map((p, i) => (
                <div key={i} className="project-card">
                    <img src={p.img} alt={p.title} />
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    </div>
                ))}

            </div>

        </section>
    );
};

export default Projects;