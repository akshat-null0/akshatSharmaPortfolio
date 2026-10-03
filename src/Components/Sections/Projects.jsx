const projectData = [
  {
    title: "Thomas Northman Portfolio",
    description: "A responsive portfolio website featuring a modern hero section, project showcase grid, skills overview, and integrated contact links.",
    tags: ["HTML5", "CSS3", "Responsive Design"],
    liveUrl: "https://thomas-northman-portfolio.netlify.app",
    githubUrl: "https://github.com/akshat69sh/Thomas-Northman-HTML-CSS-.git",
    image: "/Images/ThomasNorthman.png",
  },
 {
    title: "Calculator.io",
    description: "An interactive web calculator supporting standard arithmetic operations, dynamic display updates, and a responsive interface.",
    tags: ["JavaScript", "HTML5", "CSS3"],
    liveUrl: "https://calculator-io-app.netlify.app", // Update with your actual Netlify URL after deploy
    githubUrl: "",
    image: "/Images/calculator.png", // Save a screenshot of the calculator in public/Images/
  },
  // Add remaining projects here...
];

function Projects() {
  return (
    <div className="bg-brand-bg min-h-screen w-full flex flex-col justify-between px-10 py-8">
      {/* Heading section */}
      <div className="absolute top-30">
        <span className="text-neon font-mono text-sm block mb-2">SELECTED PROJECTS</span>
        <h1 className="text-5xl font-jakarta text-brand-white font-bold leading-tight">
          Interfaces built with <br />
          <span className="text-neon">precision</span> and modern code.
        </h1>
        <p className="text-base text-gray-400 mt-4 max-w-2xl">
          A showcase of interactive web applications and UI designs built with React,
          Tailwind CSS, and modern JavaScript.
        </p>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-auto pt-6 top-100 absolute ">
        {projectData.map((project, idx) => (
          <div
            key={idx}
            className="rounded-3xl border border-gray-800 bg-[#111] p-5 flex flex-col justify-between hover:cursor-pointer hover:border-neon transition-colors duration-300"
          >
            <div>
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-36 object-cover rounded-2xl mb-4"
              />
              <h3 className="text-lg font-semibold text-white">{project.title}</h3>
              <p className="text-sm text-gray-400 mt-2">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mt-3">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-xs bg-gray-800 text-neon px-2 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 mt-5 text-sm">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="text-neon underline hover:opacity-80"
              >
                Live Demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 underline hover:text-white"
              >
                Source Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;