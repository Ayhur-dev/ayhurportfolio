import { motion } from "framer-motion";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import profile from "../assets/back-min.png";

const ease = [0.22, 1, 0.36, 1];

const socials = [
  { label: "GitHub", href: "https://github.com/Ayhur-dev", Icon: FiGithub },
  { label: "X", href: "https://x.com/ayhurdev?s=11", Icon: FaXTwitter },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/victor-samuel-8349a5350",
    Icon: FiLinkedin,
  },
];

const links = ["Skills", "Projects", "Experience" ];

const Footer = () => {
  return (
    <footer className="bg-[#181818] px-6! pt-10! ">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease }}
        className="mx-auto! max-w-300"
      >
        <div className="flex items-center gap-3">
          <img
            src={profile}
            alt="Samuel Damilare"
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="text-[17px] text-white">Samuel Damilare</span>
        </div>

        <p className="font-naru mt-5! text-[15px] leading-6 font-medium text-gray-400">
          I build fast, polished, and user-friendly products that deliver real
          value
        </p>

        <div className="mt-5! flex gap-2.5">
          {socials.map(({ label, href, Icon }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black"
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </div>

        <nav aria-label="Footer" className="mt-8! flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link}
              href={"#" + link.toLowerCase()}
              className="font-naru w-fit text-[15px] text-white transition-colors duration-300 hover:text-neutral-500"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="mt-10! border-t border-white/10 py-10! text-center">
          <p className="text-[15px] text-neutral-500">
            © {new Date().getFullYear()} — Copyright. All Rights reserved
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;