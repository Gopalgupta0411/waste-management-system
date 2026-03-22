import React from "react";

const AboutUs = () => {
  return (
    <div className="p-8 bg-gradient-to-b from-green-50 to-emerald-100 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white/80 backdrop-blur-md shadow-lg rounded-2xl p-10">
        {/* ---------- HEADER ---------- */}
        <h1 className="text-4xl font-extrabold text-green-700 text-center mb-6">
          About WasteSys
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed mb-10 text-center">
          <strong>WasteSys</strong> is a Smart Waste Management & Sanitization Monitoring
          System that leverages AI and IoT for cleaner, greener, and more sustainable cities.
        </p>

        {/* ---------- MISSION & VISION ---------- */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-green-50 p-6 rounded-xl shadow">
            <h2 className="text-2xl font-bold text-green-600 mb-3">Our Mission</h2>
            <p className="text-gray-700">
              To empower municipalities and citizens with data-driven tools that enhance
              sanitation, reduce pollution, and promote efficient waste segregation.
            </p>
          </div>
          <div className="bg-emerald-50 p-6 rounded-xl shadow">
            <h2 className="text-2xl font-bold text-green-600 mb-3">Our Vision</h2>
            <p className="text-gray-700">
              To create smarter, cleaner cities through technology-driven waste management
              and active citizen participation.
            </p>
          </div>
        </div>

        {/* ---------- TEAM SECTION ---------- */}
        <h2 className="text-3xl font-bold text-green-700 text-center mb-8">
          Meet Our Team
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            {
              name: "Gopal Gupta",
              role: "Team Leader & Full-Stack Developer",
              desc: "Leads full system development, integrates frontend-backend, and oversees project coordination.",
            },
            {
              name: "Harshit",
              role: "Frontend Developer",
              desc: "Implements responsive UI using React and Tailwind CSS, ensuring smooth user experience.",
            },
            {
              name: "Rantidev Choudhary",
              role: "Backend & Database",
              desc: "Develops Express APIs, connects MongoDB, and handles authentication and data management.",
            },
            {
              name: "Anirudh Sirohi",
              role: "AI & IoT Integration",
              desc: "Integrates AI waste detection and real-time sanitization monitoring using intelligent sensors.",
            },
          ].map((member, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition duration-300"
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-white text-3xl font-bold mb-4">
                {member.name[0]}
              </div>
              <h3 className="text-xl font-semibold text-green-700">{member.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{member.role}</p>
              <p className="text-gray-700 text-sm">{member.desc}</p>
            </div>
          ))}
        </div>

        {/* ---------- CONTACT FORM ---------- */}
        <h2 className="text-3xl font-bold text-green-700 text-center mb-6">
          Contact Us
        </h2>
        <form className="max-w-3xl mx-auto bg-white/70 backdrop-blur-md shadow p-8 rounded-xl mb-10">
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-1">Message</label>
            <textarea
              rows="4"
              placeholder="Write your message here..."
              className="w-full p-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold py-3 rounded-lg shadow-md hover:scale-[1.02] transition"
          >
            Send Message
          </button>
        </form>

        {/* ---------- SUPERVISOR SECTION ---------- */}
        <div className="text-center mt-10 border-t pt-6">
          <h3 className="text-xl font-semibold text-green-700 mb-2">
            Guided By
          </h3>
          <p className="text-gray-700 text-lg font-medium">
            Dr. Rajeev Kumar
          </p>
          <p className="text-gray-600">
            Professor, Department of Computer Science & Engineering<br />
            Moradabad Institute of Technology, Moradabad
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
