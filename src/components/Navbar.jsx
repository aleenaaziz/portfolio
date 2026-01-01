import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-900/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        
        <div className="text-xl font-bold tracking-wide text-white">
          <span className="text-sky-400">Alina</span>Aziz
        </div>

        
        <ul className="hidden md:flex space-x-8 text-slate-300 font-medium">
          {["Home", "Skills", "Projects", "Experience", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="relative hover:text-sky-400 transition after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-sky-400 hover:after:w-full after:transition-all"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={
                open
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-white/10">
          <ul className="flex flex-col p-6 space-y-6 text-slate-200">
            {["Home", "Skills", "Projects", "Experience", "Contact"].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="block text-lg hover:text-sky-400 transition"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </nav>
  );
}
