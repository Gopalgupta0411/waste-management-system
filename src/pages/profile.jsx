import React, { useState, useEffect } from "react";

function Profile() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    // For demo — get user from localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      setFormData(storedUser);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const res = await fetch(`http://localhost:50021/api/users/${user._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setMessage(data.message);
      localStorage.setItem("user", JSON.stringify(formData));
    } catch (error) {
      console.error(error);
    }
  };

  if (!user) return <p className="text-center mt-10">Please login first.</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-green-50">
      <div className="bg-white shadow-md rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-semibold text-center mb-6">👤 My Profile</h2>

        <div className="space-y-3">
          <input
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-2 border rounded-md"
          />
          <input
            name="email"
            value={formData.email || ""}
            disabled
            className="w-full p-2 border rounded-md bg-gray-100 cursor-not-allowed"
          />
          <input
            name="phone"
            value={formData.phone || ""}
            onChange={handleChange}
            placeholder="Phone"
            className="w-full p-2 border rounded-md"
          />
          <input
            name="address"
            value={formData.address || ""}
            onChange={handleChange}
            placeholder="Address"
            className="w-full p-2 border rounded-md"
          />
          <input
            name="city"
            value={formData.city || ""}
            onChange={handleChange}
            placeholder="City"
            className="w-full p-2 border rounded-md"
          />
          <input
            name="pincode"
            value={formData.pincode || ""}
            onChange={handleChange}
            placeholder="Pincode"
            className="w-full p-2 border rounded-md"
          />
          <input
            name="role"
            value={formData.role || "Citizen"}
            disabled
            className="w-full p-2 border rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        <button
          onClick={handleUpdate}
          className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white py-2 rounded-md transition"
        >
          Update Profile
        </button>

        {message && <p className="text-center text-green-600 mt-3">{message}</p>}
      </div>
    </div>
  );
}

export default Profile;
