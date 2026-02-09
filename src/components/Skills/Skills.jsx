import { motion } from "framer-motion";
import SkillCard from "./SkillCard";
import { skills } from "../../data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen w-full px-6 py-20 flex justify-center"
    >
      <div className="max-w-6xl w-full">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold text-white text-center mb-14"
        >
          Skills
        </motion.h2>

        {/* Skill Categories */}
        <div className="space-y-14">
          {skills.map((group, groupIndex) => (
            <div key={group.category}>
              <h3 className="text-xl text-blue-400 mb-6">
                {group.category}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {group.items.map((skill, index) => (
  <SkillCard
    key={skill.name}
    skill={skill}
    index={index + groupIndex * 4}
  />
))}

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
