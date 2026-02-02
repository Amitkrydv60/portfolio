function Projects() {
  const projects = [
    {
      title: "MERN Portfolio Website",
      description:
        "A premium personal portfolio built using React and Tailwind CSS to showcase skills and projects.",
      tech: ["React", "Tailwind CSS"],
      live: "https://your-portfolio-link.vercel.app",
      github: "https://github.com/amit-yadav/portfolio",
    },
    {
      title: "MERN Authentication App",
      description:
        "Secure authentication system with login, signup, JWT, MongoDB, and Express.",
      tech: ["MongoDB", "Express", "Node.js"],
      live: "https://mern-auth-app.vercel.app",
      github: "https://github.com/amit-yadav/mern-auth",
    },
    {
      title: "Dashboard Web App",
      description:
        "Responsive admin dashboard with REST API integration and modern UI.",
      tech: ["React", "REST API"],
      live: "https://dashboard-app.vercel.app",
      github: "https://github.com/amit-yadav/dashboard",
    },
  ];

  return (
    <section id="projects" className="min-h-screen px-10 py-28 bg-blue-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-extrabold mb-16">
          My <span className="text-purple-500">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-blue-200 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-2xl font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-600 mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-black text-white px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-purple-500 text-black rounded-lg hover:bg-purple-400 transition"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 border border-black rounded-lg hover:bg-black hover:text-white transition"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
