import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contacts() {
  const contacts = [
    {
      name: "Email",
      value: "anjalijaisinghani42@email.com",
      icon: FaEnvelope,
      link: "mailto:anjalijaisinghani42@email.com",
      color: "hover:border-red-400 hover:text-red-400",
    },
    {
      name: "GitHub",
      value: "github.com/anjalijaisinghani",
      icon: FaGithub,
      link: "https://github.com/anjalijaisinghani",
      color: "hover:border-gray-300 hover:text-gray-300",
    },
    {
      name: "LinkedIn",
      value: "linkedin.com/in/anjali-jaisinghani",
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/anjali-jaisinghani-764409347/",
      color: "hover:border-blue-400 hover:text-blue-400",
    },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen px-6 py-20 flex flex-col items-center justify-center"
    >
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl text-white mb-6"
      >
        Let’s Connect
      </motion.h2>

      <p className="text-gray-400 mb-14 text-center max-w-xl">
      Actively pursuing opportunities to turn ideas into scalable, real-world solutions.
Open to full-time roles, internships, and impactful collaborations with teams building meaningful products.
Let’s connect if you’re building something meaningful.
      </p>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl w-full">
        {contacts.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.a
              key={item.name}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className={`bg-white/5 border border-white/10 backdrop-blur-md
                          rounded-2xl p-6 text-center transition
                          ${item.color}`}
            >
              <Icon className="text-4xl mx-auto mb-4" />

              <h3 className="text-lg font-semibold text-white mb-2">
                {item.name}
              </h3>

              <p className="text-sm text-gray-400 break-all">
                {item.value}
              </p>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
