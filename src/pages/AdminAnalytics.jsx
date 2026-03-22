import React, { useEffect, useMemo, useState } from "react";
import Card from "../components/Card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const API_BASE = "http://localhost:5002";

const STATUS_COLORS = {
  pending: "#f97316", // orange
  "in-progress": "#0ea5e9", // sky
  resolved: "#22c55e", // green
  completed: "#16a34a", // darker green
};

export default function AdminAnalytics() {
  const [complaints, setComplaints] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch complaints + users together
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cRes, uRes] = await Promise.all([
          fetch(`${API_BASE}/api/complaints`),
          fetch(`${API_BASE}/api/users`),
        ]);

        const [complaintsData, usersData] = await Promise.all([
          cRes.json(),
          uRes.json(),
        ]);

        setComplaints(Array.isArray(complaintsData) ? complaintsData : []);
        setUsers(Array.isArray(usersData) ? usersData : []);
      } catch (err) {
        console.error("Admin Analytics load error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 🔹 Derived metrics from data
  const stats = useMemo(() => {
    const totalComplaints = complaints.length;

    const statusCounts = complaints.reduce(
      (acc, c) => {
        const s = (c.status || "pending").toLowerCase();
        if (s === "in-progress") acc.inProgress += 1;
        else if (s === "resolved" || s === "completed") acc.resolved += 1;
        else acc.pending += 1;
        return acc;
      },
      { pending: 0, inProgress: 0, resolved: 0 }
    );

    // complaints per ward
    const byWardMap = complaints.reduce((acc, c) => {
      const ward = c.wardNumber || "Unknown";
      acc[ward] = (acc[ward] || 0) + 1;
      return acc;
    }, {});
    const wardList = Object.entries(byWardMap)
      .map(([ward, count]) => ({ ward, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // top 5 wards

    // users
    const totalUsers = users.length;
    const adminCount = users.filter(
      (u) => (u.role || "").toLowerCase() === "admin"
    ).length;
    const citizenCount = totalUsers - adminCount;

    // last 5 complaints (for table)
    const latestComplaints = [...complaints]
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
      )
      .slice(0, 5);

    return {
      totalComplaints,
      statusCounts,
      wardList,
      totalUsers,
      adminCount,
      citizenCount,
      latestComplaints,
    };
  }, [complaints, users]);

  const statusChartData = [
    {
      name: "Pending",
      value: stats.statusCounts.pending,
      key: "pending",
    },
    {
      name: "In Progress",
      value: stats.statusCounts.inProgress,
      key: "in-progress",
    },
    {
      name: "Resolved",
      value: stats.statusCounts.resolved,
      key: "resolved",
    },
  ];

  const userChartData = [
    { name: "Admins", value: stats.adminCount },
    { name: "Citizens", value: stats.citizenCount },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-green-700">
            Administrative Dashboard & Analytics
          </h2>
          <p className="text-sm text-gray-600">
            A real-time overview of complaints, sanitization status and user
            activity inside the WasteSys platform.
          </p>
        </div>
      </div>

      {loading ? (
        <p className="text-gray-500 text-sm">Loading live analytics…</p>
      ) : (
        <>
          {/* Top summary cards */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Total Complaints
              </p>
              <p className="text-3xl font-bold text-green-600 mt-1">
                {stats.totalComplaints}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                All waste and sanitation reports logged by citizens.
              </p>
            </Card>

            <Card>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Pending
              </p>
              <p className="text-3xl font-bold text-amber-500 mt-1">
                {stats.statusCounts.pending}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Complaints waiting for assignment or action.
              </p>
            </Card>

            <Card>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                In Progress
              </p>
              <p className="text-3xl font-bold text-sky-600 mt-1">
                {stats.statusCounts.inProgress}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Locations where teams are currently responding.
              </p>
            </Card>

            <Card>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Resolved / Sanitized
              </p>
              <p className="text-3xl font-bold text-emerald-600 mt-1">
                {stats.statusCounts.resolved}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Areas marked as cleaned and sanitized by the admin.
              </p>
            </Card>
          </div>

          {/* Charts row */}
          <div className="grid lg:grid-cols-3 gap-4">
            {/* Complaints by status */}
            <Card title="Complaints by Status">
              {stats.totalComplaints === 0 ? (
                <p className="text-xs text-gray-500">
                  No complaints yet. Once citizens start reporting, this chart
                  will show how many are pending, in progress and resolved.
                </p>
              ) : (
                <div style={{ height: 260 }}>
                  <ResponsiveContainer>
                    <BarChart data={statusChartData}>
                      <XAxis dataKey="name" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="value">
                        {statusChartData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={STATUS_COLORS[entry.key]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </Card>

            {/* Top Wards */}
            <Card title="Top Wards by Number of Complaints">
              {stats.wardList.length === 0 ? (
                <p className="text-xs text-gray-500">
                  No ward-wise data available yet.
                </p>
              ) : (
                <ul className="space-y-2 text-sm">
                  {stats.wardList.map((w) => (
                    <li
                      key={w.ward}
                      className="flex items-center justify-between border rounded-lg px-3 py-2"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">
                          Ward {w.ward}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          High waste generation / frequent complaints
                        </p>
                      </div>
                      <span className="text-sm font-bold text-green-600">
                        {w.count}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            {/* Users distribution */}
            <Card title="Platform Users (Admin vs Citizens)">
              {stats.totalUsers === 0 ? (
                <p className="text-xs text-gray-500">
                  No registered users found.
                </p>
              ) : (
                <div style={{ height: 260 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={userChartData}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={80}
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                      >
                        {userChartData.map((entry, index) => (
                          <Cell
                            key={`cell-user-${index}`}
                            fill={index === 0 ? "#22c55e" : "#0ea5e9"}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </Card>
          </div>

          {/* Latest complaints table */}
          <Card title="Most Recent Complaints">
            {stats.latestComplaints.length === 0 ? (
              <p className="text-xs text-gray-500">No complaints yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-gray-500 border-b">
                      <th className="py-2 pr-4">Location</th>
                      <th className="py-2 pr-4">Ward</th>
                      <th className="py-2 pr-4">Citizen</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2 pr-4">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.latestComplaints.map((c) => {
                      const s = (c.status || "pending").toLowerCase();
                      let statusColor = "text-sky-600";
                      if (s === "pending") statusColor = "text-amber-600";
                      if (s === "resolved" || s === "completed")
                        statusColor = "text-emerald-600";

                      return (
                        <tr key={c._id} className="border-b last:border-b-0">
                          <td className="py-2 pr-4">
                            <div className="font-medium text-gray-800">
                              {c.location || "Reported location"}
                            </div>
                            <div className="text-[11px] text-gray-500">
                              {c.wasteType
                                ? c.wasteType.toUpperCase()
                                : "Mixed waste"}
                            </div>
                          </td>
                          <td className="py-2 pr-4 text-xs text-gray-700">
                            {c.wardNumber || "N/A"}
                          </td>
                          <td className="py-2 pr-4 text-xs text-gray-700">
                            {c.userName || "Citizen"}
                          </td>
                          <td className={`py-2 pr-4 text-xs font-semibold ${statusColor}`}>
                            {s.toUpperCase()}
                          </td>
                          <td className="py-2 pr-4 text-[11px] text-gray-500">
                            {c.createdAt
                              ? new Date(c.createdAt).toLocaleString()
                              : "N/A"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
