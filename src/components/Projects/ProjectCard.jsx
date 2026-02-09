import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

export default function ProjectCard({ project, onOpen, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden
                 backdrop-blur-md hover:shadow-xl transition cursor-pointer"
      onClick={() => onOpen(project)}
    >
      {/* Image */}
      <img
        src={project.image}
        alt={project.title}
        className="h-44 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-lg font-semibold text-white mb-2">
          {project.title}
        </h3>

        <p className="text-sm text-gray-300 mb-4">
          {project.description}
        </p>

        {/* Icons */}
        <div className="flex gap-4 text-xl">
          <a href={project.github} target="_blank" onClick={e => e.stopPropagation()}>
            <FaGithub className="hover:text-white transition" />
          </a>
         
        </div>
      </div>
    </motion.div>
  );
}
