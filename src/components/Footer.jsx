import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="text-white font-bold text-lg">
          <span className="text-sky-400">Alina</span>Aziz
        </div>

        <ul className="flex gap-6 text-slate-400 font-medium">
          {["Home", "Skills", "Projects", "Experience", "Contact"].map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="hover:text-sky-400 transition"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-6 text-slate-400">
          <a
            href="https://github.com/aleenaaziz"
            target="_blank"
            className="hover:text-sky-400 transition"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/alina-aziz-495878296/"
            target="_blank"
            className="hover:text-sky-400 transition"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="https://twitter.com/YOUR_USERNAME"
            target="_blank"
            className="hover:text-sky-400 transition"
          >
            <FaTwitter size={20} />
          </a>
        </div>

      </div>

      <p className="text-center text-slate-500 mt-6 text-sm">
        &copy; {new Date().getFullYear()} Alina Aziz. All rights reserved.
      </p>
    </footer>
  );
}
