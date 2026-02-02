function About() {
  return (
    <section
      id="about"
      className="min-h-screen px-10 py-28 bg-black text-white flex items-center"
    >
      <div className="max-w-5xl">
        <h2 className="text-5xl font-extrabold mb-10">
          About <span className="text-purple-400">Me</span>
        </h2>

        <p className="text-gray-300 text-lg leading-9 mb-6">
          I’m <span className="text-white font-semibold">Amit Yadav</span>, a
          passionate <span className="text-purple-400">MERN Stack Developer</span>{" "}
          and Computer Science Engineering student who loves building clean,
          scalable, and user-focused web applications.
        </p>

        <p className="text-gray-300 text-lg leading-9 mb-6">
          My core expertise lies in{" "}
          <span className="text-purple-400">
            MongoDB, Express.js, React.js, and Node.js
          </span>
          . I enjoy turning ideas into real-world products, writing maintainable
          code, and designing smooth user experiences.
        </p>

        <p className="text-gray-300 text-lg leading-9 mb-10">
          I’m constantly learning new technologies, improving my problem-solving
          skills, and working on projects that challenge me to grow as a
          full-stack developer.
        </p>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-2 text-purple-400">
              Frontend
            </h3>
            <p className="text-gray-300">
              React, Tailwind CSS, modern UI/UX, responsive design
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-2 text-purple-400">
              Backend
            </h3>
            <p className="text-gray-300">
              Node.js, Express.js, REST APIs, authentication
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-2 text-purple-400">
              Database
            </h3>
            <p className="text-gray-300">
              MongoDB, schema design, data modeling
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
