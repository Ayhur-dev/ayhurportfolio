import { motion, useScroll, useTransform } from "framer-motion";
import TechText from "./TechText";
import Beams from "./Beams";
import { useRef } from "react";


import {
  FaNode,
  FaPhp,
  FaBootstrap,
  FaReact,
  FaJsSquare,
  FaGit,
  FaFigma,
  FaSass,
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

const Hero = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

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

  const doubled = [...skills, ...skills];

  return (
    <section
      ref={sectionRef}
      className="relative bg-black min-h-screen pt-32! pb-15!"
      style={{ overflow: "hidden" }}
    >
      <div className="absolute inset-0 z-0" style={{ height: "100%" }}>
        <Beams
          beamWidth={3}
          beamHeight={30}
          beamNumber={20}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={30}
          beamColor="#000000"
          backgroundColor="#000000"
        />
      </div>

      <div className="relative z-10 mx-auto! px-6! pb-5! pt-10! md:px-8! pointer-events-none">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="md:mb-0! -mb-5! flex items-center gap-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm text-gray-400">Available for work</span>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-6 -mt-4">
            <div
              style={{ width: "100%", height: "120px", position: "relative" }}
              className="max-w-95 md:max-w-full"
            >
              <TechText
                text="Fullstack Developer"
                fontWeight={600}
                fontSize={55}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={15}
                color="#ffffff"
                accentColor="#ffffff"
                letterSpacing={-0.05}
                reach={200}
                softness={0.7}
                strokeWidth={1.5}
                speed={1}
                lineStyle="dashed"
                selection
                labels
                draggable
                sweep
              />
            </div>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="font-naru text-md text-white mb-10! leading-relaxed max-w-xl!"
          >
            Hi, I'm Samuel Damilare, a frontend engineer in Nigeria building
            fast, accessible web experiences. I focus on modern JavaScript
            frameworks and clean, scalable interfaces.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex gap-4 md:mt-0 mt-10! flex-wrap pointer-events-auto"
          >
            <button className="font-djore px-5! py-1.5! md:px-6! md:py-4.5 text-[10px] md:text-[12px] border border-gray-600 text-white rounded-full hover:border-white transition-colors duration-300">
              See my works
            </button>
            <button className="font-djore flex items-center gap-2 px-5! py-3.5! md:px-6! md:py-3.5! text-[10px] md:text-[12px] bg-white text-black font-medium rounded-full hover:bg-gray-100 transition-colors duration-300">
              Contact Me <span>→</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute w-full bottom-16!">
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10"
          style={{
            background:
              "linear-gradient(to right, rgba(10,10,10,0.9), transparent)",
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10"
          style={{
            background:
              "linear-gradient(to left, rgba(10,10,10,0.9), transparent)",
          }}
        />

        <motion.div
          className="flex gap-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {doubled.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-2 shrink-0 px-4! py-3!"
                style={{
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "16px",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  background: "transparent",
                }}
              >
                {IconComponent ? (
                  <IconComponent size={28} style={{ color: skill.color }} />
                ) : (
                  <span
                    className="text-sm font-bold"
                    style={{ color: skill.color }}
                  >
                    {skill.label}
                  </span>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
