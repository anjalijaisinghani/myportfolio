import { motion } from "framer-motion";
import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

const certifications = [
  {
    title: "Java Programming & Object-Oriented Concepts",
    platform: "GeeksforGeeks",
    year: "2025",
    description:
      "Comprehensive understanding of Java fundamentals, OOP principles, exception handling, collections, and problem-solving using Java.",
    link: "https://drive.google.com/file/d/1RtNEL2dP_jfvBRLkpkiy4YUCITYRO0M6/view",
    badge:
      "https://media.geeksforgeeks.org/wp-content/uploads/20230808154434/gfg_logo.png",
  },
  {
    title: "Java Programming",
    platform: "Infosys Springboard",
    year: "2025",
    description:
      "Covered Java fundamentals, object-oriented programming, exception handling, and backend-oriented programming concepts.",
    link:"https://drive.google.com/file/d/18W2imdYYLw-I7hIMrJdQ3FAa7w3t7o6Z/view?usp=drive_link",
    badge:
      "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  },
  {
    title: "Python Programming",
    platform: "GeeksforGeeks",
    year: "2025",
    description:
      "Learned Python fundamentals, data structures, functions, file handling, and applied Python to real-world problems.",
    link:"https://drive.google.com/file/d/1LiOQMJ4lBur6PdSTcaCKjjkZNA8UXa5Z/view?usp=drive_link",
    badge:
      "https://media.geeksforgeeks.org/wp-content/uploads/20230808154434/gfg_logo.png",
  },
  {
    title: "Python Programming",
    platform: "Infosys Springboard",
    year: "2025",
    description:
      "Explored Python for backend logic, data handling, and automation through hands-on exercises and mini projects.",
    link:"https://drive.google.com/file/d/15PvjXKvHoJ65LKYSgDgfn0TUD4Hxzl4B/view?usp=drive_link",
      badge:
      "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  },
  {
    title: "Data Structures and Algorithms",
    platform: "Infosys Springboard",
    year: "2025",
    description:
      "Strong foundation in arrays, linked lists, stacks, queues, trees, sorting, searching, and algorithmic problem-solving.",
    link:"https://drive.google.com/file/d/1W7jC9ZdO6UHFA_9qrMqhleESvon4ICJP/view?usp=drive_link",
      badge:
      "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  },
  {
    title: "Database Management System (DBMS)",
    platform: "Infosys Springboard",
    year: "2025",
    description:
      "Learned relational databases, SQL queries, normalization, indexing, transactions, and database design principles.",
    link:"https://drive.google.com/file/d/1rs-dD8VkF0C6ZY7wl4f62rZdLhYp7RDb/view?usp=drive_link",
      badge:
      "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  },
  {
    title: "Introduction to NoSQL Databases",
    platform: "Infosys Springboard",
    year: "2025",
    description:
      "Understood NoSQL concepts, differences from relational databases, and basics of document-based and key-value stores.",
    link:"https://drive.google.com/file/d/13ZTIoYqh53rzY-5jms4tSRhjTd10RLRy/view?usp=drive_link",
      badge:
      "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  },
  {
    title: "Data Visualization with Power BI",
    platform: "EXCELR",
    year: "2025",
    description:
      "Hands-on experience with Power BI including data cleaning, DAX, KPI dashboards, and real-world case studies.",
    link:"https://drive.google.com/file/d/164n35lzzDpB2ZrKztVQcpWAUZCPSzxNa/view?usp=drive_link",
      badge:
      "https://upload.wikimedia.org/wikipedia/commons/c/cf/Microsoft_Power_BI_logo.svg",
  },
  {
    title: "Introduction to Tableau",
    platform: "Simplilearn",
    year: "2024",
    description:
      "Built interactive dashboards using Tableau with charts, filters, and storytelling techniques.",
    link:"https://drive.google.com/file/d/1gNghkMuEyR16GDjUViF8ZnSLhnHOEbrJ/view?usp=drive_link",
      badge:
      "https://upload.wikimedia.org/wikipedia/commons/1/10/Tableau_Logo.png",
  },
  {
    title: "Agile Scrum Methodology",
    platform: "Infosys Springboard",
    year: "2025",
    description:
      "Learned Agile principles, Scrum roles, sprint planning, backlog management, and collaborative development practices.",
    link:"https://drive.google.com/file/d/1S7qienoyCi0-MxNJRZhc-WNX7Hc4wewY/view?usp=drive_link",
      badge:
      "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="min-h-screen px-6 py-20 flex flex-col items-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl text-white mb-14"
      >
        Certifications
      </motion.h2>

      <div className="grid sm:grid-cols-2 gap-8 max-w-6xl w-full">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="bg-white/5 border border-white/10 backdrop-blur-md
                       rounded-2xl p-6 transition"
          >
            <div className="flex items-start gap-3 mb-3">
              <FaCertificate className="text-blue-400 text-xl mt-1" />
              <h3 className="text-lg font-semibold text-white">
                {cert.title}
              </h3>
            </div>

            <p className="text-sm text-gray-400 mb-2">
              {cert.platform} • {cert.year}
            </p>

            <p className="text-sm text-gray-300 mb-4">
              {cert.description}
            </p>

            <div className="flex items-center justify-between">
              {cert.badge && (
                <img
                  src={cert.badge}
                  alt={cert.platform}
                  className="h-8 object-contain"
                />
              )}

              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 text-sm flex items-center gap-2 hover:underline"
                >
                  View Certificate <FaExternalLinkAlt size={12} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
