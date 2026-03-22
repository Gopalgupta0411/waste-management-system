import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ResetPassword() {
  const { token } = useParams(); // URL se token lete hain
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      return alert("Please fill all fields!");
    }
    if (newPassword !== confirmPassword) {
      return alert("Passwords do not match!");
    }

    try {
      const res = await fetch(`http://localhost:5002/api/reset-password/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword }),
      });

      const data = await res.json();
      alert(data.message);

      if (data.message === "Password reset successful!") {
        navigate("/login");
      }
    } catch (err) {
      alert("Error resetting password!");
      console.error(err);
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://thegreenplanetsolutions.com/blog/wp-content/uploads/2024/11/waste-management-1.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 bg-white/20 backdrop-blur-lg shadow-lg rounded-2xl p-8 w-96 border border-white/30">
        <h2 className="text-3xl font-semibold text-white text-center mb-4">
          Reset Password
        </h2>

        <input
          type="password"
          placeholder="New Password"
          className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none mb-3"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none mb-3"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          onClick={handleResetPassword}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition duration-300"
        >
          Reset Password
        </button>

        <button
          onClick={() => navigate("/login")}
          className="w-full mt-2 bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg transition duration-300"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default ResetPassword;
