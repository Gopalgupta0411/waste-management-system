// src/components/ComplaintCard.jsx
import React from "react";

export default function ComplaintCard({ complaint, isAdmin, onResolve, onDelete }) {
  return (
    <div className="border rounded p-3 flex flex-col md:flex-row justify-between gap-3">
      <div>
        <h4 className="font-semibold">{complaint.description}</h4>
        <p className="text-sm text-gray-700">
          👤 {complaint.userName} | 📍 {complaint.location} (Ward {complaint.wardNumber})
        </p>
        <p className="text-xs text-gray-500">
          Priority: {complaint.priority} | Waste: {complaint.wasteType}
        </p>
        <p
          className={`text-xs font-semibold mt-1 ${
            complaint.status === "resolved" ? "text-green-700" : "text-orange-600"
          }`}
        >
          Status: {complaint.status || "pending"}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {complaint.imagePath && (
          <a
            href={`http://localhost:50021/${complaint.imagePath}`}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-blue-600 underline"
          >
            View Image
          </a>
        )}

        {isAdmin && complaint.status !== "resolved" && (
          <button
            onClick={() => onResolve(complaint._id)}
            className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
          >
            Resolve
          </button>
        )}

        {isAdmin && (
          <button
            onClick={() => onDelete(complaint._id)}
            className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
