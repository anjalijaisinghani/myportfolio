import { motion } from "framer-motion";

export default function SkillCard({ skill, index }) {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      className="flex flex-col items-center justify-center gap-3
                 p-6 rounded-xl bg-white/5 backdrop-blur-md
                 border border-white/10
                 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]
                 transition-all duration-300"
    >
      {/* ICON */}
      <Icon
        size={36}
        style={{ color: skill.color }}   // 🔥 THIS is the key
      />

      {/* NAME */}
      <p className="text-sm text-gray-200 font-medium">
        {skill.name}
      </p>
    </motion.div>
  );
}
