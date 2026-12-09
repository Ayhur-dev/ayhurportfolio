import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, scale: 1.06 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1.1, ease } },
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

const CTA = () => {
  return (
    <section
      id="contact"
      className="bg-[#181818] px-6! pb-24! md:px-8! md:pb-12!"
    >
      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative mx-auto! flex min-h-80 max-w-300 items-center justify-center overflow-hidden rounded-3xl md:min-h-125"
      >
        <img
          src="https://picsum.photos/seed/letsbuild/1600/900"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 px-6! py-12! text-center">
          <h2 className="mx-auto! max-w-65 text-3xl font-light text-white md:max-w-none md:text-[34px]">
            Let’s Build Something Great
          </h2>
          <p className="font-naru mx-auto! mt-4! max-w-75 text-[15px] font-medium text-white/70 md:max-w-none md:text-base">
            Let's bring your ideas to life with thoughtful design and code
          </p>

          <motion.a
            href="mailto:you@example.com"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            className="group font-djore mt-7! inline-flex items-center gap-2 rounded-full bg-white px-6! py-3! text-[11px] font-medium text-black shadow-[0_0_0_0_rgba(255,255,255,0)] transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.35)] md:text-[12px]"
          >
            Contact Me
            <span className="relative block h-4 w-4 overflow-hidden">
              <span className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5">
                <Arrow />
              </span>
              <span className="absolute inset-0 -translate-x-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0">
                <Arrow />
              </span>
            </span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
