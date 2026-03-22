import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // 🔐 LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5002/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await res.json();

      if (res.ok && result.message === "Login successful!") {
        // Save user
        localStorage.setItem("user", JSON.stringify(result.user));

        if (result.token) {
          localStorage.setItem("token", result.token);
        }

        // ✅ Redirect to dashboard
        navigate("/dashboard");
      } else {
        alert(result.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("⚠️ Unable to connect to server!");
    } finally {
      setLoading(false);
    }
  };

  // 🔑 FORGOT PASSWORD
  const handleForgotPassword = async () => {
    if (!resetEmail) return alert("Please enter your email!");

    try {
      const res = await fetch("http://localhost:5002/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resetEmail }),
      });

      const data = await res.json();
      alert(data.message);
      setShowForgotPassword(false);
    } catch (err) {
      alert("Error sending reset link!");
    }
  };

  return (
    <div
      className="h-screen w-full flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://thegreenplanetsolutions.com/blog/wp-content/uploads/2024/11/waste-management-1.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Card */}
      <div className="relative z-10 bg-white/20 backdrop-blur-md shadow-lg rounded-2xl p-8 w-96 border border-white/30">
        <h2 className="text-3xl font-semibold text-white text-center mb-4">
          Login
        </h2>

        {!showForgotPassword ? (
          <>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition duration-300 disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="text-white text-center mt-3">
              <button
                onClick={() => setShowForgotPassword(true)}
                className="text-green-300 hover:underline"
              >
                Forgot Password?
              </button>
            </p>

            <p className="text-white text-center mt-4">
              Don’t have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-green-300 hover:underline cursor-pointer"
              >
                Signup
              </span>
            </p>
          </>
        ) : (
          <>
            <h3 className="text-xl text-center text-white mb-3">
              Reset Your Password
            </h3>

            <input
              type="email"
              placeholder="Enter your registered email"
              className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none mb-3"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              required
            />

            <button
              onClick={handleForgotPassword}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition duration-300"
            >
              Send Reset Link
            </button>

            <button
              onClick={() => setShowForgotPassword(false)}
              className="w-full mt-2 bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg transition duration-300"
            >
              Back to Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;