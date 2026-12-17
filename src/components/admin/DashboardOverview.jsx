import React, { useEffect, useState } from "react";
import {
  FaUsers,
  FaChalkboardTeacher,
  FaUserGraduate,
  FaBook,
  FaMoneyBillWave,
  FaEye,
  FaChartLine,
} from "react-icons/fa";
import API from "../../api";

const StatCard = ({ icon, label, value, color = "text-spark" }) => (
  <div className="bg-panel border border-line rounded-2xl p-6 flex items-center justify-between hover:border-ember-core/50 transition-colors">
    <div>
      <p className="text-sm text-steel">{label}</p>
      <h2 className={`text-2xl font-bold ${color}`}>{value}</h2>
    </div>
    <div className={color}>{icon}</div>
  </div>
);

// Superadmin-only landing tab. Platform-wide numbers + a simple traffic
// view, backed by GET /api/stats/overview (Backend/controllers/statsController.js).
// No charting library is added for the 7-day trend — it's a handful of
// CSS bars, which is all this needs.
const DashboardOverview = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get("/stats/overview");
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard stats");
        console.error(err);
      }
    };
    load();
  }, []);

  if (error) return <p className="text-ember-hot text-center mt-8">{error}</p>;
  if (!data) return <p className="text-spark text-center mt-8">Loading...</p>;

  const { users, courses, revenue, traffic } = data;
  const maxDayCount = Math.max(1, ...traffic.last7Days.map((d) => d.count));

  return (
    <div className="bg-panel text-spark max-w-6xl mx-auto px-4 py-8 space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-center mb-8">Dashboard</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard icon={<FaUsers size={28} />} label="Total users" value={users.total} />
          <StatCard
            icon={<FaUserGraduate size={28} />}
            label="Students"
            value={users.students}
            color="text-blue-400"
          />
          <StatCard
            icon={<FaChalkboardTeacher size={28} />}
            label="Teachers"
            value={users.teachers}
            color="text-purple-400"
          />
          <StatCard
            icon={<FaBook size={28} />}
            label="Courses"
            value={`${courses.active} active${courses.removed ? ` · ${courses.removed} removed` : ""}`}
          />
          <StatCard
            icon={<FaMoneyBillWave size={28} />}
            label="Total revenue"
            value={`$${revenue.totalRevenue.toLocaleString()}`}
            color="text-green-400"
          />
          <StatCard
            icon={<FaMoneyBillWave size={28} />}
            label="Course purchases"
            value={revenue.coursePurchases}
            color="text-green-400"
          />
          <StatCard
            icon={<FaMoneyBillWave size={28} />}
            label="Subscriptions"
            value={revenue.subscriptions}
            color="text-green-400"
          />
          <StatCard
            icon={<FaEye size={28} />}
            label="Total page views"
            value={traffic.totalPageViews.toLocaleString()}
            color="text-ember-hot"
          />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FaChartLine className="text-ember-hot" /> Site traffic — last 7 days
        </h2>
        <div className="bg-panel border border-line rounded-2xl p-6">
          <div className="flex items-end justify-between gap-3 h-40">
            {traffic.last7Days.map((day) => (
              <div key={day.date} className="flex-1 flex flex-col items-center justify-end h-full">
                <span className="text-xs text-steel-dim mb-1">{day.count}</span>
                <div
                  className="w-full bg-ember-core rounded-t-md transition-all"
                  style={{ height: `${Math.max(4, (day.count / maxDayCount) * 100)}%` }}
                />
                <span className="text-xs text-steel-dim mt-2">
                  {new Date(day.date).toLocaleDateString(undefined, { weekday: "short" })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {traffic.topPaths.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Top pages</h2>
          <div className="bg-panel border border-line rounded-2xl divide-y divide-line">
            {traffic.topPaths.map((p) => (
              <div key={p.path} className="flex items-center justify-between px-5 py-3">
                <span className="text-steel font-mono text-sm truncate">{p.path}</span>
                <span className="text-spark font-semibold">{p.count.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardOverview;
