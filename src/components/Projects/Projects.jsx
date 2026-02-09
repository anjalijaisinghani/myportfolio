import { useState, useEffect } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects } from "../../data/projects";

export default function Projects({ setIsProjectOpen }) {
  const [activeProject, setActiveProject] = useState(null);

  const openProject = (project) => {
    setActiveProject(project);
    setIsProjectOpen(true); // 🔥 hide navbar
  };

  const closeProject = () => {
    setActiveProject(null);
    setIsProjectOpen(false); // 🔥 show navbar
  };
  return (
    <section id="projects" className="min-h-screen px-6 py-20">
      <h2 className="text-4xl text-white text-center mb-14">Projects</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            onOpen={openProject}
          />
        ))}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={closeProject}
      />
    </section>
  );
}
