import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-emerald-100 flex flex-col">
      
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-green-700">
          WasteSys 🌱
        </h1>

        <div className="space-x-4">
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 text-green-700 border border-green-600 rounded-lg hover:bg-green-50"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between flex-1 px-10 py-10">
        
        {/* Left Text */}
        <div className="max-w-xl space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Smart Waste Management <br />
            <span className="text-green-600">for Cleaner Cities</span>
          </h2>

          <p className="text-gray-600 text-lg">
            Report waste issues, track sanitization, and monitor real-time
            cleaning activities. Helping municipalities and citizens work
            together for a cleaner environment.
          </p>

          <div className="space-x-4">
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 text-lg"
            >
              Get Started
            </button>

            <button
              onClick={() => navigate("/about")}
              className="px-6 py-3 border border-green-600 text-green-700 rounded-lg hover:bg-green-50 text-lg"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="mt-10 md:mt-0">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2909/2909764.png"
            alt="waste"
            className="w-80 drop-shadow-lg"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-10 px-8 shadow-inner">
        <h3 className="text-2xl font-semibold text-center text-green-700 mb-8">
          Key Features
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-md">
            <h4 className="font-bold text-green-700 mb-2">
              AI Waste Detection 🤖
            </h4>
            <p className="text-sm text-gray-600">
              Automatically identify waste type using AI-powered image analysis.
            </p>
          </div>

          <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-md">
            <h4 className="font-bold text-green-700 mb-2">
              Complaint Tracking 📍
            </h4>
            <p className="text-sm text-gray-600">
              Submit and track waste complaints with real-time updates.
            </p>
          </div>

          <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-md">
            <h4 className="font-bold text-green-700 mb-2">
              Sanitization Monitoring 🧼
            </h4>
            <p className="text-sm text-gray-600">
              See how and when your area is cleaned and sanitized.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 text-sm text-gray-500">
        © 2026 WasteSys | Smart City Initiative
      </footer>
    </div>
  );
}