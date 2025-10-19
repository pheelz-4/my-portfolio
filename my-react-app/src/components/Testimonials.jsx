import React from "react";

const testimonials = [
 {
    name: "Sarah Johnson",
    feedback: "Working with Blaq_pheelz was a pleasure! The website exceeded our expectations.",
    title: "CEO, TechCorp"
 },
    {
    name: "Elon Musk",
    feedback: "A creative developer who brings designs to life flawlessly.",
    title: "UI/UX Manager, SpaceX"  
 },
    {
    name: "Mr. Zein",
    feedback: "Fast delivery, great communication, and amazing results!.",
    title: "Project Manager"  
 },
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="testimonials-section">
            <h2>Testimonials</h2>
            <div className="testimonials-grid">
                 {testimonials.map((t, i) => (
                <div key={i} className="testimonial-card">
                    <h4>{t.name}</h4>
                    <span>{t.title}</span>
                    <p>"{t.feedback}"</p>
                    </div>
                ))}

            </div>

        </section>
    );
};

export default Testimonials;