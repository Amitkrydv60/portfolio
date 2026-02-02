import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { SiTailwindcss, SiExpress, SiMongodb, SiPostman } from "react-icons/si";

function Skills() {
  const skills = {
    Frontend: [
      { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
      { name: "React", icon: <FaReact className="text-cyan-400" /> },
      { name: "Tailwind", icon: <SiTailwindcss className="text-sky-400" /> },
    ],
    Backend: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
      { name: "Express", icon: <SiExpress className="text-gray-300" /> },
    ],
    Database: [
      { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
    ],
    Tools: [
      { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
    ],
  };

  return (
    <section
      id="skills"
      className="min-h-screen px-10 py-28 bg-gradient-to-b from-black to-gray-900 text-white"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-extrabold mb-14">
          My <span className="text-purple-400">Skills</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-2xl hover:scale-[1.02] transition"
            >
              <h3 className="text-2xl font-semibold mb-6 text-purple-400">
                {category}
              </h3>

              <div className="grid grid-cols-2 gap-5">
                {items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-4 bg-black/40 p-4 rounded-xl hover:bg-purple-500 hover:text-black transition"
                  >
                    <span className="text-2xl">{skill.icon}</span>
                    <span className="font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-gray-400 text-center mt-20 text-lg">
          MERN Stack focused • Clean code • Scalable solutions
        </p>
      </div>
    </section>
  );
}

export default Skills;
