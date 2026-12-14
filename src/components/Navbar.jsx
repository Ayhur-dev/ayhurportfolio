import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import profile from "../assets/back-min.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY;
    if (latest > previous && latest > 80) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setLastScrollY(latest);
  });

  const menuVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
    exit: { opacity: 0 },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: 20 },
  };

  const links = ["Skills", "Projects", "Experience"];

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: -100, opacity: 0 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4! px-6!"
      >
        {/* Desktop Navbar */}
        <div
          className="hidden md:flex items-center justify-between w-full max-w-3xl px-6! py-3! rounded-full border border-white/10 gap-4!"
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
        >
          <div className="flex items-center gap-3">
            <img
              src={profile}
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="font-djore text-white font-light text-[10px]">
              Samuel Damilare
            </span>
          </div>

          <div className="flex items-center gap-14">
            {links.map((link, index) => (
              <a
                key={index}
                href={"#" + link.toLowerCase()}
                className="font-djore text-white hover:text-gray-400 text-[10px] transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>

          <button className="font-djore flex items-center gap-1 px-5! py-2! bg-white text-black text-[10px] rounded-full hover:bg-gray-100 transition-colors duration-300">
            Contact Me →
          </button>
        </div>

        {/* Mobile Navbar */}
        <div
          className="flex md:hidden items-center justify-between w-full px-4! py-3! rounded-full border border-white/10"
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
        >
          <div className="flex items-center gap-3">
            <img
              src={profile}
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-white font-medium text-sm">
              Samuel Damilare
            </span>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-9 h-8 rounded-md flex items-center justify-center bg-white"
          >
            <div className="relative w-5 h-4 flex flex-col justify-between">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
                className="w-5 h-0.5 bg-black block origin-center"
              />
              <motion.span
                animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="w-5 h-0.5 bg-black block"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
                className="w-5 h-0.5 bg-black block origin-center"
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 left-0 right-0 z-40 bg-black pt-24! pb-10! px-6! md:hidden"
          >
            <div className="pt-5!">
              <motion.ul className="flex flex-col gap-2 mb-1!">
                {links.map((link, index) => (
                  <motion.li key={index} variants={itemVariants}>
                    <a
                      href={"#" + link.toLowerCase()}
                      onClick={() => setIsOpen(false)}
                      className="font-djore text-[10px] text-white hover:text-gray-400 transition-colors"
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              {/* <motion.div variants={itemVariants} className="mt-8!">
                <button className="flex items-center gap-1 px-3! py-2! bg-white text-black font-medium rounded-full hover:bg-gray-100 transition-colors">
                  Contact Me →
                </button>
              </motion.div> */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
