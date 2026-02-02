import { useState } from "react";
import certificate from "../assets/internship-certificate.jpg";

function Certificates() {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="certificates"
      className="py-20 px-10 bg-gradient-to-b from-gray-900 to-black text-white"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-6">
          Internship <span className="text-purple-400">Certificate</span>
        </h2>

        <p className="text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Successfully completed a MERN Stack internship, gaining hands-on
          experience with real-world projects, modern UI design, and scalable
          backend development.
        </p>

        {/* Button */}
        <button
          onClick={() => setOpen(true)}
          className="inline-block bg-purple-500 text-black px-8 py-4 rounded-xl font-semibold hover:bg-purple-400 transition"
        >
          View Internship Certificate
        </button>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative">
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute -top-10 right-0 text-white text-3xl hover:text-purple-400"
            >
              ✕
            </button>

            {/* Rotated Certificate */}
            <img
              src={certificate}
              alt="Internship Certificate"
              className="-rotate-90 h-[85vh] rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;
