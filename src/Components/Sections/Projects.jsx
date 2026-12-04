import { ExternalLink, Code2 } from "lucide-react";

const projectData = [
  {
    id: 1,
    title: "Thomas Northman Portfolio",
    description:
      "A responsive portfolio website featuring a modern hero section, project showcase grid, skills overview, and integrated contact links.",
    tags: ["HTML5", "CSS3", "Responsive Design"],
    liveUrl: "https://thomas-northman-website.vercel.app",
    githubUrl: "https://github.com/akshat-null0/thomas-northman-website.git",
    image: "/Images/ThomasNorthman.png",
  },
  {
    id: 2,
    title: "Calculator.io",
    description:
      "An interactive web calculator supporting standard arithmetic operations, dynamic display updates, and a responsive interface.",
    tags: ["JavaScript", "HTML5", "CSS3"],
    liveUrl: "https://calculatorio-zeta.vercel.app",
    githubUrl: "https://github.com/akshat-null0/Calculator.io.git",
    image: "/Images/calculator.png",
  },
];

function Projects() {
  return (
    <div className="bg-brand-bg min-h-screen w-full flex flex-col justify-between pt-24 pb-12 px-6 sm:px-10 lg:px-16">
      
      {/* Header Section */}
      <header className="max-w-4xl">
        <span className="text-neon font-mono text-xs sm:text-sm font-semibold tracking-widest block mb-2 uppercase">
          Selected Projects
        </span>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-jakarta text-brand-white font-bold leading-tight tracking-tight">
          Interfaces built with <br className="hidden sm:inline" />
          <span className="text-neon">precision</span> and modern code.
        </h1>

        <p className="text-sm sm:text-base text-gray-400 mt-4 max-w-2xl font-space leading-relaxed">
          A showcase of interactive web applications and UI designs built with
          React, Tailwind CSS, and modern JavaScript.
        </p>
      </header>

      {/* Responsive Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 mb-auto">
        {projectData.map((project) => (
          <article
            key={project.id}
            className="rounded-3xl border border-gray-800 bg-[#111] p-5 flex flex-col justify-between hover:border-neon transition-all duration-300 group hover:-translate-y-1"
          >
            <div>
              {/* Thumbnail */}
              <div className="w-full h-40 overflow-hidden rounded-2xl mb-4 bg-zinc-900 border border-white/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Title & Description */}
              <h2 className="text-lg sm:text-xl font-semibold text-white font-jakarta">
                {project.title}
              </h2>

              <p className="text-xs sm:text-sm text-gray-400 mt-2 font-mono leading-relaxed line-clamp-3">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono bg-zinc-900 text-neon border border-neon/20 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/10 text-xs sm:text-sm font-mono">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-neon hover:underline"
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
                >
                  <Code2 size={14} />
                  <span>Source Code</span>
                </a>
              ) : (
                <span className="text-gray-600 cursor-not-allowed">Private Repo</span>
              )}
            </div>
          </article>
        ))}
      </section>

    </div>
  );
}

export default Projects;