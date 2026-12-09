import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FaReact,
  FaJsSquare,
  FaGit,
  FaFigma,
  FaSass,
  FaNode,
  FaPhp,
  FaBootstrap,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiRedux,
  SiNetlify,
  SiGsap,
  SiVercel,
  SiVuedotjs,
} from "react-icons/si";

const Skills = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const skills = [
    { name: "HTML5", icon: null, label: "HTML5", color: "#e34f26" },
    { name: "CSS3", icon: null, label: "CSS3", color: "#1572b6" },
    { name: "JavaScript", icon: FaJsSquare, color: "#f7df1e" },
    { name: "React", icon: FaReact, color: "#61dafb" },
    { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
    { name: "Redux", icon: SiRedux, color: "#764abc" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
    { name: "Sass", icon: FaSass, color: "#cc6699" },
    { name: "GSAP", icon: SiGsap, color: "#88ce02" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
    { name: "Netlify", icon: SiNetlify, color: "#00c7b7" },
    { name: "Git", icon: FaGit, color: "#f1502f" },
    { name: "Figma", icon: FaFigma, color: "#f24e1e" },
    { name: "Vercel", icon: SiVercel, color: "#ffffff" },
    { name: "PHP", icon: FaPhp, color: "#777bb4" },
    { name: "Bootstrap", icon: FaBootstrap, color: "#7952b3" },
    { name: "Node.js", icon: FaNode, color: "#68a063" },
    { name: "Vue.js", icon: SiVuedotjs, color: "#42b883" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="skills" className=" py-24!  pb-0! flex items-center justify-center">
      <div
        className="w-full py-12! px-6! md:px-8!"
        style={{
          backgroundColor: "#181818",
          minHeight: "80%",
        }}
      >
        <div className="max-w-5xl! mx-auto! px-6! md:px-8!">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16!"
          >
            <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">
              Tech Stack
            </span>
            <h2 className="text-2xl md:text-4xl! font-bold mt-4! mb-4! text-white">
              Tools I Build With
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              A curated set of technologies I rely on to build modern web
              experiences
            </p>
          </motion.div>

          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
           className="grid grid-cols-3 md:flex md:flex-wrap justify-center gap-3"
          >
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="flex items-center gap-2 px-5! py-3! rounded-full border border-zinc-800 bg-zinc-900 hover:border-zinc-600 transition-colors duration-300 cursor-pointer"
                >
                  {IconComponent ? (
                    <IconComponent size={20} style={{ color: skill.color }} />
                  ) : (
                    <span
                      className="text-sm font-bold"
                      style={{ color: skill.color }}
                    >
                      {skill.label}
                    </span>
                  )}
                  <span className="text-gray-300 text-sm font-medium whitespace-nowrap">
                    {skill.name}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
