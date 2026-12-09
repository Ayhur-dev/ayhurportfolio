import { motion } from "framer-motion";
import NxyCollective from "../assets/Screenshot 2026-11-26 115120.png";
import PagyClone from "../assets/rr.png";
import DuranJoy from "../assets/durian.png";

const projects = [
  {
    title: "NyxCollective",
    description:
      "A modern fashion e-commerce platform designed to deliver a seamless online shopping experience, allowing users to explore collections, discover products, and shop effortlessly through an intuitive interface.",
    image: NxyCollective,
    source: "https://github.com/Ayhur-dev/NyxCollective/blob/main/README.md",
    live: "https://nyx-collectives.vercel.app/",
  },
  {
    title: "Pagy Clone",
    description:
      "A modern, fully responsive landing page recreation designed to deliver an engaging user experience through fluid animations, interactive elements, and a clean, visually appealing interface.",
    image: PagyClone,
    source: "https://github.com/Ayhur-dev/Pagy-Clone",
    live: "https://pagy-clone.vercel.app/",
  },
  {
    title: "Durian Joy",
    description:
      "A vibrant, responsive landing page recreation for an organic fruit juice brand, featuring fresh product showcases and an expanded selection of ice cream offerings, brought to life with engaging visuals and smooth animations.",
    image: DuranJoy,
    source: "https://github.com/Ayhur-dev/DurianJoy-Animated-Landing-Page",
    live: "https://durianjoy-animated.vercel.app/",
  },
  // {
  //   title: "Eventra",
  //   description:
  //     "A modern event discovery platform that helps users find, explore, buy tickets, and stay updated on events happening around them.",
  //   image: "https://picsum.photos/seed/eventra/1200/630",
  //   source: "#",
  //   live: "#",
  // },
];

const reveal = {
  hidden: { opacity: 0, scale: 1.06 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
};

const Arrow = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-[#141414] px-6! py-24! md:px-8! md:py-32!"
    >
      <div className="mx-auto! max-w-300">
        <div className="mb-10! text-center md:mb-12!">
          <span className="inline-block rounded-full bg-[#101010] px-3! py-1.5! text-[10px] font-semibold uppercase tracking-widest text-white">
            Projects
          </span>
          <h2 className="mt-5! text-2xl font-light text-white md:text-[28px]">
            Projects I’ve Shipped
          </h2>
          <p className="font-naru mt-3! text-[15px] font-medium text-gray-300 md:text-base">
            A selection of web apps I've designed, built, and deployed
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="group flex flex-col gap-3 rounded-3xl border border-white/5 bg-[#141414] p-2! transition-colors duration-500 hover:border-white/15"
            >
              <div className="aspect-4/3 overflow-hidden rounded-2xl md:aspect-[1.91/1]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col rounded-2xl border border-white/5 bg-[#101010] p-6! md:p-8!">
                <h3 className="text-2xl font-light text-white md:text-[26px]">
                  {project.title}
                </h3>
                <p className="font-naru mt-4! mb-8! max-w-md text-base leading-6 font-medium text-gray-300">
                  {project.description}
                </p>

                <div className="mt-auto! grid grid-cols-2 gap-2 md:flex md:gap-3">
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noreferrer"
                    className="font-djore flex items-center justify-center whitespace-nowrap rounded-full border border-white/60 px-2! py-2.5! text-[9px] text-white transition-colors duration-300 hover:border-white md:px-5! md:py-3! md:text-[12px]"
                  >
                    Source Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="font-djore flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-2! py-2.5! text-[9px] font-medium text-black transition-colors duration-300 hover:bg-gray-200 md:px-5! md:py-3! md:text-[12px]"
                  >
                    Live Website
                    <span className="hidden md:inline-flex">
                      <Arrow />
                    </span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
