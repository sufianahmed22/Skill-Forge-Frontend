import React from "react";
import { useSelector } from "react-redux";
import { FaMoneyBillWave, FaChartLine, FaClock, FaWallet, FaUserGraduate } from "react-icons/fa";

const Earnings = () => {
  const courses = useSelector(state => state.courses.courses);
  const totalEarnings = Object.values(courses).reduce((acc, c) => acc + (c.revenue || 0), 0);
  const totalStudents = Object.values(courses).reduce((acc, c) => acc + (c.studentCount || 0), 0);
  const monthlyRevenue = Math.round(totalEarnings / 12);

  const statCards = [
    { title: "Total Earnings", value: `$${totalEarnings.toLocaleString()}`, color: "text-green-600", icon: <FaMoneyBillWave className="text-3xl"/> },
    { title: "Monthly Revenue", value: `$${monthlyRevenue.toLocaleString()}`, color: "text-green-500", icon: <FaChartLine className="text-3xl"/> },
    { title: "Total Students", value: totalStudents.toLocaleString(), color: "text-blue-500", icon: <FaUserGraduate className="text-3xl"/> },
  ];

  return (
    <div className="bg-white text-gray-900 max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 text-center">Earnings Overview</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((card, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:border-green-300 p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">{card.title}</p>
              <h2 className={`text-2xl font-bold ${card.color}`}>{card.value}</h2>
            </div>
            <div className={`${card.color}`}>{card.icon}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Earnings;