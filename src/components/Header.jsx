import profile from "../assets/profile.png";

function Header() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-between px-10 pt-32 bg-gradient-to-br from-black via-gray-900 to-black text-white"
    >
      {/* Left */}
      <div className="md:w-1/2">
        <h1 className="text-5xl font-extrabold mb-6">
          Hi, I'm <span className="text-purple-400">Amit Yadav</span>
        </h1>

        <p className="text-xl text-gray-300 mb-6">
          MERN Stack Developer building modern, scalable and
          performance-driven web applications.
        </p>

        <div className="flex gap-4">
          <a
            href="#projects"
            className="bg-purple-500 px-6 py-3 rounded-lg hover:bg-purple-600 transition"
          >
            View Projects
          </a>

          {/* Download Resume */}
          <a
            href="/Amit_Yadav_Resume.pdf"
            download="Amit_Yadav_Resume.pdf"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            Download Resume
          </a>
        </div>
      </div>

      {/* Right */}
      <div className="mt-12  md:mr-10">
        <img
          src={profile}
          alt="Amit Yadav"
          className="w-72 h-72 object-cover rounded-2xl border-purple-500 border-4 shadow-xl"
        />
      </div>
    </section>
  );
}

export default Header;
