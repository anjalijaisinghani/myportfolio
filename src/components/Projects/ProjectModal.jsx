import { motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#0f0f0f] p-6 rounded-2xl max-w-xl w-full relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <FaTimes />
        </button>

        <img
          src={project.image}
          className="rounded-lg mb-4"
          alt={project.title}
        />

        <h2 className="text-2xl text-white font-semibold mb-2">
          {project.title}
        </h2>

<ul className="list-disc list-inside text-gray-300 space-y-2 mb-6">
  {project.details.map((point, index) => (
    <li key={index}>{point}</li>
  ))}
</ul>

        <div className="flex flex-wrap gap-2">
          {project.tech.map(t => (
            <span
              key={t}
              className="px-3 py-1 text-xs bg-white/10 rounded-full text-gray-200"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
