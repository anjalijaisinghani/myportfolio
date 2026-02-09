import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contacts from "./components/Contact/Contacts";
import Certifications from "./components/Certifications/Certifications";

import { useState } from "react";


function App() {
    const [isProjectOpen, setIsProjectOpen] = useState(false);

  return (
    <>
      <Navbar hidden={isProjectOpen} />
      <Hero />
      <About />
      <Skills />
      <Certifications />
      <Projects setIsProjectOpen={setIsProjectOpen} />
      <Contacts />

    </>
  );
}

export default App;
