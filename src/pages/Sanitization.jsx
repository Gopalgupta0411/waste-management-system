import React, { useEffect, useState } from "react";
import Card from "../components/Card";

const API_BASE = "http://localhost:5002/api/complaints";

const processSteps = [
  {
    step: 1,
    title: "Report Received",
    desc: "A citizen report or smart bin alert is logged in the system with location, ward and photo evidence.",
  },
  {
    step: 2,
    title: "Site Assessment",
    desc: "The sanitation supervisor verifies the hotspot and prioritizes it based on risk and crowd density.",
  },
  {
    step: 3,
    title: "Team & Route Assignment",
    desc: "A field sanitization team is assigned with a planned route, equipment and disinfectant requirement.",
  },
  {
    step: 4,
    title: "Waste Removal & Disinfection",
    desc: "Garbage is removed and the surrounding area is sprayed with disinfectant to control odour and pathogens.",
  },
  {
    step: 5,
    title: "Post-Sanitization Update",
    desc: "The team updates the system with completion status, time and optional before/after photos.",
  },
];

export default function Sanitization() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setComplaints(data);
    } catch (err) {
      console.error("Error loading complaints for sanitization:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const totalReports = complaints.length;
  const completed = complaints.filter((c) => {
    const s = (c.status || "").toLowerCase();
    return s === "resolved" || s === "completed";
  }).length;
  const inProgress = complaints.filter((c) => {
    const s = (c.status || "").toLowerCase();
    return s === "in-progress";
  }).length;
  const pending = totalReports - (completed + inProgress);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-green-700">
            Sanitization Monitoring & Hygiene Status
          </h2>
          <p className="text-sm text-gray-600">
            This page shows how citizen waste reports are converted into real
            on-ground cleaning and sanitization actions across the city.
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            Reported Hotspots
          </p>
          <p className="text-3xl font-bold text-green-600 mt-1">
            {totalReports}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Total garbage / overflow locations currently tracked by the system.
          </p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            Sanitization Completed
          </p>
          <p className="text-3xl font-bold text-emerald-600 mt-1">
            {completed}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Locations where cleaning and disinfection have been marked as done.
          </p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            In Progress
          </p>
          <p className="text-3xl font-bold text-sky-600 mt-1">
            {inProgress}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Hotspots where field teams are currently responding.
          </p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            Waiting in Queue
          </p>
          <p className="text-3xl font-bold text-amber-500 mt-1">
            {pending < 0 ? 0 : pending}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Reports logged and verified, waiting to be scheduled for sanitization.
          </p>
        </Card>
      </div>

      {/* Main content */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* LEFT: Live list from complaints */}
        <Card title="Sanitization Queue & Activity">
          {loading ? (
            <p className="text-sm text-gray-500">Loading activity…</p>
          ) : complaints.length === 0 ? (
            <p className="text-sm text-gray-500">
              No reported hotspots yet. Once a citizen submits a waste complaint,
              the location will appear here with its sanitization status.
            </p>
          ) : (
            <div className="space-y-3 text-sm max-h-[420px] overflow-y-auto pr-1">
              {complaints.map((c) => {
                const statusRaw = (c.status || "pending").toLowerCase();
                let badgeClass =
                  "bg-sky-50 text-sky-700"; // default: queued / pending
                let statusLabel = "Queued for sanitization";

                if (statusRaw === "in-progress") {
                  badgeClass = "bg-amber-50 text-amber-700";
                  statusLabel = "Team dispatched / in progress";
                } else if (
                  statusRaw === "resolved" ||
                  statusRaw === "completed"
                ) {
                  badgeClass = "bg-emerald-50 text-emerald-700";
                  statusLabel = "Cleaned & sanitized";
                }

                return (
                  <div
                    key={c._id}
                    className="border rounded-lg px-3 py-2 hover:bg-gray-50 transition"
                  >
                    <p className="font-semibold text-gray-800">
                      {c.location || "Reported location"}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Ward {c.wardNumber || "N/A"} • Reported by{" "}
                      {c.userName || "Citizen"}
                    </p>

                    {c.wasteType && (
                      <p className="text-xs text-green-700 mt-0.5">
                        Waste type: {c.wasteType.toUpperCase()}
                      </p>
                    )}

                    {c.description && (
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                        {c.description}
                      </p>
                    )}

                    <p className="text-[11px] text-gray-400 mt-1">
                      Logged on:{" "}
                      {c.createdAt
                        ? new Date(c.createdAt).toLocaleString()
                        : "N/A"}
                    </p>

                    <span
                      className={`inline-block mt-2 text-[11px] px-2 py-0.5 rounded-full ${badgeClass}`}
                    >
                      {statusLabel}
                    </span>
                  </div>
                );
              })}

              <p className="text-[11px] text-gray-400">
                * This list is powered by the Complaint & Report module. Whenever
                an admin updates a complaint&apos;s status, the sanitization
                progress is reflected here in real time.
              </p>
            </div>
          )}
        </Card>

        {/* RIGHT: Clean English explanation of process */}
        <div className="lg:col-span-2">
          <Card title="How the City Handles Waste Sanitization">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              {processSteps.map((s) => (
                <div
                  key={s.step}
                  className="flex items-start gap-3 bg-gradient-to-r from-green-50 to-emerald-50/40 rounded-xl p-3"
                >
                  <div className="flex-shrink-0 h-7 w-7 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold">
                    {s.step}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{s.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 text-xs text-gray-500">
              From a citizen&apos;s point of view, this page is a transparent
              window into how{" "}
              <span className="font-semibold text-green-700">
                your waste complaint is tracked until the area is actually
                cleaned and sanitized
              </span>
              . It helps build trust that the city is not only collecting waste,
              but also maintaining hygiene around vulnerable spots.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
