import React from "react";
import Navbar from "./components/Navbar";
import Main from "./components/Main";
import About from "./components/About";
import Projects from "./components/projects";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

function App() {
  return (
    <>
     <Navbar />
    <Main />
    <About />
    <Projects />
    <Testimonials />
    <Contact />
    </>
  )
};

export default App;