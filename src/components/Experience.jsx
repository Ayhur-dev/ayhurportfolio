import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const experiences = [
  {
    role: "Freelance Full Stack Developer",

    period: "2023 - 2024",
    points: [
      "Developed responsive web applications and landing pages for personal and client-focused projects",
      "Built modern frontend interfaces using Vue,React,and Tailwind CSS.",
      "Implemented backend functionality and database integration using Flask,Express, PostgreSQL, and MySQL.",
      "Collaborated on project requirements,UI implementation,and responsive optimization across devices",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Codevanta Tech Startup",
    period: "2024 - 2024",
    points: [
      "I built responsive and interactive frontend interfaces using React and Tailwind CSS,improving user experience and application performance",

      "Developed and maintained scalable backend APIs using.NET,implementing authentication, business logic, and secure data handling",

      "Designed and optimized database structures using both NoSQL and MySQL,selecting the appropriate database based on data needs and performance requirements",

      "Collaborated with product designers and backend engineers to translate requirements into clean, functional features"
    ],
  },
  {
    role: "Frontend Developer",
    company: "Noolu Hq",
    period: "2025 - 2026",
    points: [
      "Developed responsive and modern user interfaces for client web projects using Vue.js,React, JavaScript, and Tailwind CSS",

      "Collaborated with designers and developers to implement clean,user-focused frontend experiences across multiple projects",

      "Built reusable UI components and optimized layouts for responsiveness and cross-device compatibility",

      "Integrated frontend applications with backend APIs and contributed to improving overall application performance and usability",

      "Participated in project revisions,debugging,and frontend feature implementation within collaborative development workflows",

    ],
  },
  
];

const ease = [0.22, 1, 0.36, 1];

const rowReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const ToggleIcon = ({ open }) => (
  <motion.span
    animate={{ rotate: open ? 180 : 0 }}
    transition={{ duration: 0.4, ease }}
    className="inline-flex text-white"
  >
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v8" />
      <path d="m8 12 4 4 4-4" />
    </svg>
  </motion.span>
);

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

const Experience = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="experience"
      className="bg-[#181818] px-6! py-24! md:px-8! md:py-18!"
    >
      <div className="mx-auto! max-w">
        <div className="mb-10! text-center md:mb-12!">
          <span className="inline-block rounded-full bg-[#101010] px-3! py-1.5! text-[10px] font-semibold uppercase tracking-widest text-white">
            Experience
          </span>
          <h2 className="mt-5! text-2xl font-light text-white md:text-[28px]">
            Where I've Worked
          </h2>
          <p className="font-naru mt-3! text-[15px] font-medium text-gray-400 md:text-base">
            A summary of my professional journey and the impact I've made
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {experiences.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={`${item.company}-${item.period}`}
                variants={rowReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                onClick={() => toggle(index)}
                className="cursor-pointer rounded-3xl bg-[#141414] p-5! md:p-6!"
              >
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <h3 className="text-xl font-light text-white md:text-2xl">
                    {item.role} — {item.company}
                  </h3>
                  <span className="font-naru text-base font-medium text-gray-400">
                    {item.period}
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`experience-panel-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease }}
                      className="overflow-hidden"
                    >
                      <ul className="font-naru mt-5! flex list-disc flex-col gap-3 pl-5! text-base leading-6 font-medium text-gray-400 marker:text-gray-400">
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`experience-panel-${index}`}
                  aria-label={isOpen ? "Collapse details" : "Expand details"}
                  className="mt-5! block cursor-pointer"
                >
                  <ToggleIcon open={isOpen} />
                </button>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10! flex justify-center md:mt-12!">
          <a
            href="https://drive.google.com/file/d/1V-Oy4T0r5V2unQcyPkcpyrEYgjNdhyrC/view?usp=drive_link"
            download
            className="font-djore flex items-center gap-2 rounded-full bg-white px-5! py-2.5! text-[11px] font-medium text-black transition-colors duration-300 hover:bg-gray-200 md:py-3! md:text-[12px]"
          >
            Download My CV <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;
