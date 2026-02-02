import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! 🚀");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="min-h-screen px-10 py-28 bg-gradient-to-b from-gray-900 to-black text-white"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-extrabold mb-6">
          Contact <span className="text-purple-400">Me</span>
        </h2>

        <p className="text-gray-400 mb-16 max-w-2xl">
          I’m a MERN Stack Developer open to opportunities and collaborations.
          Let’s build something great together.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          {/* Left Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">📧 Email</h3>
              <a
                href="mailto:up60wamit@gmail.com"
                className="text-purple-400 hover:underline"
              >
                up60wamit@gmail.com
              </a>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">🌐 GitHub</h3>
              <a
                href="https://github.com/Amitkrydv60"
                target="_blank"
                rel="noreferrer"
                className="text-purple-400 hover:underline"
              >
                github.com/Amitkrydv60
              </a>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">💼 LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/amit-yadav-623292253"
                target="_blank"
                rel="noreferrer"
                className="text-purple-400 hover:underline"
              >
                linkedin.com/in/amit-yadav
              </a>
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-2xl space-y-6"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-purple-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-purple-400"
            />

            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-purple-400"
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 bg-purple-500 text-black font-semibold rounded-lg hover:bg-purple-400 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
