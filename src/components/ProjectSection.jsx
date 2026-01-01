import { projects } from "../data/Project";

export default function ProjectSection() {
  return (
    <section id="projects" className="py-24 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14">
          Featured <span className="text-sky-400">Project</span>
        </h2>

        {projects.map((project, index) => (
          <div
            key={index}
            className="grid md:grid-cols-2 gap-10 items-center"
          >
            <div className="relative group">
              <img
                src={project.images[0]}
                alt={project.title}
                className="rounded-xl shadow-xl border border-white/10"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  className="px-5 py-2 bg-sky-500 text-black rounded-lg font-semibold"
                >
                  Live Demo
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  className="px-5 py-2 border border-white/30 rounded-lg"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-slate-400 mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-slate-800 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
