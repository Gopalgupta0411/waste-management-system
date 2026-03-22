import React, { useEffect, useState } from "react";
import Card from "../components/Card";

const API_BASE = "http://localhost:5002/api/complaints";

export default function Complaints() {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const isAdmin = user?.role?.toLowerCase() === "admin";

  const [form, setForm] = useState({
    userName: user?.name || "",
    wardNumber: "",
    location: "",
    priority: "medium",
    wasteType: "unknown",
    description: "",
    aiLabel: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [complaints, setComplaints] = useState([]);

  // 🔹 load complaints (Admin → all, Citizen → only own)
  const fetchComplaints = async () => {
    try {
      let url = API_BASE;

      if (!isAdmin && user?.name) {
        // backend me agar userName filter add karna ho to yahan query bhej sakte ho
        // url += `?userName=${encodeURIComponent(user.name)}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      setComplaints(data);
    } catch (err) {
      console.error("Error fetching complaints:", err);
    }
  };

  useEffect(() => {
    fetchComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageFile) {
      alert("Please upload an image of the issue.");
      return;
    }

    setSubmitting(true);

    const data = new FormData();
    data.append("image", imageFile);
    data.append("userName", form.userName);
    data.append("location", form.location);
    data.append("wardNumber", form.wardNumber);
    data.append("description", form.description);
    data.append("priority", form.priority);
    data.append("autoDetectedWasteLabel", form.aiLabel || "");
    data.append("wasteType", form.wasteType);

    try {
      const res = await fetch(`${API_BASE}/with-image`, {
        method: "POST",
        body: data,
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || "Failed to submit complaint");
      }

      alert("Complaint submitted successfully ✅");

      setComplaints((prev) => [json.complaint, ...prev]);

      setForm((prev) => ({
        ...prev,
        wardNumber: "",
        location: "",
        description: "",
        wasteType: "unknown",
        priority: "medium",
        aiLabel: "",
      }));
      setImageFile(null);
    } catch (err) {
      console.error("Submit error:", err);
      alert(
        err.message.includes("fetch")
          ? "Cannot reach server. Please check backend (port 5002)."
          : err.message
      );
    } finally {
      setSubmitting(false);
    }
  };

  // 🔹 Admin-only: update complaint status
  const updateStatus = async (id, newStatus) => {
    if (!isAdmin) return;

    try {
      const res = await fetch(`${API_BASE}/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: newStatus,
          assignedTo: user?.name || "Admin",
        }),
      });

      const updated = await res.json();
      if (!res.ok) {
        throw new Error(updated.message || "Failed to update status");
      }

      setComplaints((prev) =>
        prev.map((c) => (c._id === id ? updated : c))
      );
    } catch (err) {
      console.error("Status update error:", err);
      alert("Failed to update status.");
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-green-700">
        Complaint & Waste Report 🗑️
      </h2>

      {/* FORM */}
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">Your Name</label>
              <input
                name="userName"
                value={form.userName}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
                required
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Location / Address</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
                placeholder="e.g., Near MIT Main Gate"
                required
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Ward Number</label>
              <input
                name="wardNumber"
                value={form.wardNumber}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
                placeholder="e.g., 47"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Priority</label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-600">Waste Type</label>
              <select
                name="wasteType"
                value={form.wasteType}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              >
                <option value="unknown">Unknown / Mixed</option>
                <option value="dry">Dry (Plastic, Paper)</option>
                <option value="wet">Wet (Food, Organic)</option>
                <option value="e-waste">E-waste</option>
                <option value="medical">Medical (Masks, Syringes)</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-600">
                AI Detected Label (optional)
              </label>
              <input
                name="aiLabel"
                value={form.aiLabel}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
                placeholder="e.g., Plastic bottle"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-600">Describe the issue</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full border rounded-md p-2"
              rows={3}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Upload Photo</label>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {imageFile && (
              <p className="text-xs text-gray-500 mt-1">
                Selected: {imageFile.name}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Complaint"}
          </button>
        </form>
      </Card>

      {/* LIST */}
      <Card title="Recent Complaints">
        {complaints.length === 0 ? (
          <p className="text-sm text-gray-500">No complaints found.</p>
        ) : (
          <div className="space-y-3 text-sm max-h-[360px] overflow-y-auto pr-1">
            {complaints.map((c) => {
              const status = (c.status || "pending").toLowerCase();
              let statusColor = "bg-sky-50 text-sky-700";
              if (status === "pending") statusColor = "bg-amber-50 text-amber-700";
              if (status === "in-progress")
                statusColor = "bg-blue-50 text-blue-700";
              if (status === "resolved" || status === "completed")
                statusColor = "bg-emerald-50 text-emerald-700";

              return (
                <div
                  key={c._id}
                  className="border rounded-lg px-3 py-2 hover:bg-gray-50 transition"
                >
                  <p className="font-semibold text-gray-800">
                    {c.location || "Reported location"}{" "}
                    <span className="text-xs text-gray-500">
                      (Ward {c.wardNumber || "N/A"})
                    </span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    By {c.userName || "Citizen"} • Priority:{" "}
                    {c.priority?.toUpperCase() || "MEDIUM"}
                  </p>

                  {c.wasteType && (
                    <p className="text-xs text-green-700">
                      Waste Type: {c.wasteType.toUpperCase()}
                    </p>
                  )}
                  {c.description && (
                    <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                      {c.description}
                    </p>
                  )}
                  <p className="text-[11px] text-gray-400 mt-1">
                    Status:{" "}
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full ${statusColor}`}
                    >
                      {status.toUpperCase()}
                    </span>{" "}
                    •{" "}
                    {c.createdAt
                      ? new Date(c.createdAt).toLocaleString()
                      : "N/A"}
                  </p>

                  {/* 🔹 Admin-only Status Buttons */}
                  {isAdmin && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        onClick={() => updateStatus(c._id, "pending")}
                        className="text-[11px] px-2 py-1 rounded-md border border-amber-400 text-amber-700 hover:bg-amber-50"
                      >
                        Mark Pending
                      </button>
                      <button
                        onClick={() => updateStatus(c._id, "in-progress")}
                        className="text-[11px] px-2 py-1 rounded-md border border-blue-400 text-blue-700 hover:bg-blue-50"
                      >
                        In Progress
                      </button>
                      <button
                        onClick={() => updateStatus(c._id, "resolved")}
                        className="text-[11px] px-2 py-1 rounded-md border border-emerald-500 text-emerald-700 hover:bg-emerald-50"
                      >
                        Mark Resolved
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
