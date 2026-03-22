import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const compositionData = [
  { name: "Organic / Wet", value: 45 },
  { name: "Plastic", value: 25 },
  { name: "Paper & Cardboard", value: 15 },
  { name: "Metal & Glass", value: 10 },
  { name: "E-waste", value: 5 },
];

const weeklyCollection = [
  { day: "Mon", kg: 480 },
  { day: "Tue", kg: 520 },
  { day: "Wed", kg: 510 },
  { day: "Thu", kg: 560 },
  { day: "Fri", kg: 590 },
  { day: "Sat", kg: 640 },
  { day: "Sun", kg: 430 },
];

const wardStatus = [
  { ward: "Ward 21", bins: "12 / 15", status: "Normal" },
  { ward: "Ward 32", bins: "9 / 10", status: "High Fill" },
  { ward: "Ward 47", bins: "7 / 9", status: "Attention" },
  { ward: "Ward 05", bins: "14 / 15", status: "Normal" },
];

const recentComplaints = [
  {
    title: "Overflowing bin near MIT Gate",
    ward: "Ward 47",
    time: "1 hr ago",
    status: "Pending",
  },
  {
    title: "E-waste dumped at Market Road",
    ward: "Ward 11",
    time: "3 hrs ago",
    status: "In-Progress",
  },
  {
    title: "Street cleaning overdue in Block-C",
    ward: "Ward 32",
    time: "Yesterday",
    status: "Resolved",
  },
];

const COLORS = ["#22c55e", "#0ea5e9", "#f97316", "#6366f1", "#e11d48"];

export default function Dashboard() {
  const [stats, setStats] = useState({
    activeBins: 128,
    pendingComplaints: 24,
    todaysCollection: 512,
    aiDetections: 37,
  });

  // 👉 Future: yahan se backend se data la sakte ho
  // useEffect(() => {
  //   fetch("http://localhost:5002/api/dashboard-summary")
  //     .then(res => res.json())
  //     .then(data => setStats(data))
  //     .catch(console.error);
  // }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-green-700">
            Smart City Waste Overview
          </h2>
          <p className="text-sm text-gray-500">
            Live snapshot of bins, complaints, and today&apos;s collection.
          </p>
        </div>
        <div className="text-xs md:text-sm text-gray-500">
          Last updated: <span className="font-semibold">Just now</span>
        </div>
      </div>

      {/* Top KPI cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            Active Smart Bins
          </p>
          <p className="text-3xl font-bold text-green-600 mt-1">
            {stats.activeBins}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Bins reporting live in the city
          </p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            Pending Complaints
          </p>
          <p className="text-3xl font-bold text-amber-500 mt-1">
            {stats.pendingComplaints}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Require action from municipality
          </p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            Today&apos;s Collection
          </p>
          <p className="text-3xl font-bold text-emerald-600 mt-1">
            {stats.todaysCollection}
            <span className="text-base font-medium text-gray-500"> kg</span>
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Estimated based on filled bins
          </p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            AI Detections Today
          </p>
          <p className="text-3xl font-bold text-sky-600 mt-1">
            {stats.aiDetections}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Waste images auto-classified by AI
          </p>
        </Card>
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Waste composition pie chart */}
        <Card title="Waste Composition (City-wide)">
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={compositionData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  label
                >
                  {compositionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Weekly collection trend */}
        <Card title="Weekly Waste Collection Trend (kg)">
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={weeklyCollection}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="kg"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom row: ward status + recent complaints + system health */}
      <div className="grid xl:grid-cols-3 gap-4">
        {/* Ward-wise bin status */}
        <Card title="Ward-wise Bin Fill Status">
          <ul className="divide-y text-sm">
            {wardStatus.map((w) => (
              <li key={w.ward} className="py-2 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-800">{w.ward}</p>
                  <p className="text-xs text-gray-500">
                    Smart bins active: {w.bins}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    w.status === "Normal"
                      ? "bg-emerald-50 text-emerald-700"
                      : w.status === "High Fill"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {w.status}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Recent complaints / reports */}
        <Card title="Recent Complaints & Reports">
          <div className="space-y-3 text-sm">
            {recentComplaints.map((c, idx) => (
              <div
                key={idx}
                className="border rounded-lg px-3 py-2 hover:bg-gray-50 transition"
              >
                <p className="font-medium text-gray-800">{c.title}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {c.ward} • {c.time}
                </p>
                <span
                  className={`inline-block mt-1 text-[11px] px-2 py-0.5 rounded-full ${
                    c.status === "Resolved"
                      ? "bg-emerald-50 text-emerald-700"
                      : c.status === "In-Progress"
                      ? "bg-sky-50 text-sky-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {c.status}
                </span>
              </div>
            ))}
            <p className="text-[11px] text-gray-400">
              * Live complaints synced from Complaint & Report module.
            </p>
          </div>
        </Card>

        {/* System health overview */}
        <Card title="System Health & Alerts">
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />
              <div>
                <p className="font-medium text-gray-800">
                  All core services running
                </p>
                <p className="text-xs text-gray-500">
                  Database, AI detection, and API gateway are healthy.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />
              <div>
                <p className="font-medium text-gray-800">
                  2 wards showing higher than normal bin levels
                </p>
                <p className="text-xs text-gray-500">
                  Ward 32 and Ward 47 need collection priority.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" />
              <div>
                <p className="font-medium text-gray-800">
                  Feedback response time
                </p>
                <p className="text-xs text-gray-500">
                  Avg. chatbot response: &lt; 2 seconds.
                </p>
              </div>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
