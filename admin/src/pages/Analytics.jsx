import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FiUsers, FiTrendingUp, FiCheckCircle } from 'react-icons/fi';

// Data for the default weekly view
const weeklyAttendanceData = [
  { name: 'Mon', totalStrength: 80, present: 65 },
  { name: 'Tue', totalStrength: 85, present: 70 },
  { name: 'Wed', totalStrength: 90, present: 85 },
  { name: 'Thu', totalStrength: 88, present: 78 },
  { name: 'Fri', totalStrength: 95, present: 88 },
  { name: 'Sat', totalStrength: 100, present: 95 },
  { name: 'Sun', totalStrength: 98, present: 92 },
];

// 1. NEW: Added mock data for the monthly view
const monthlyAttendanceData = [
    { name: 'Week 1', totalStrength: 400, present: 350 },
    { name: 'Week 2', totalStrength: 420, present: 380 },
    { name: 'Week 3', totalStrength: 410, present: 390 },
    { name: 'Week 4', totalStrength: 450, present: 425 },
];


const userData = [{ name: 'Active', value: 400 }, { name: 'Inactive', value: 150 }];
const COLORS = ['#4F46E5', '#D1D5DB'];

const StatCard = ({ icon, title, value, color }) => (
    <div className="flex items-center p-4 bg-white rounded-lg shadow-md">
      <div className={`p-3 rounded-full mr-4 ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
);


const Analytics = () => {
  // 2. NEW: State to manage the selected timeframe ('weekly' or 'monthly')
  const [timeframe, setTimeframe] = useState('weekly');

  // 3. NEW: Dynamically select which data to show in the chart
  const chartData = timeframe === 'weekly' ? weeklyAttendanceData : monthlyAttendanceData;

  const getButtonStyle = (buttonTimeframe) => {
    return timeframe === buttonTimeframe
      ? 'px-3 py-1 text-sm font-medium text-white bg-indigo-600 rounded-md shadow-sm'
      : 'px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200';
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">Analytics Dashboard</h1>
      
      <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard 
            icon={<FiTrendingUp size={20} className="text-white" />} 
            title="Peak Attendance" value="95 (Saturday)" color="bg-green-500" 
        />
        <StatCard 
            icon={<FiUsers size={20} className="text-white" />} 
            title="Avg. Daily Students" value="82" color="bg-blue-500"
        />
        <StatCard 
            icon={<FiCheckCircle size={20} className="text-white" />} 
            title="Avg. Attendance Rate" value="89%" color="bg-indigo-500"
        />
      </div>

      <div className="p-4 mb-8 bg-white rounded-lg shadow-md md:p-6">
        <div className="flex flex-col items-start justify-between mb-4 sm:flex-row sm:items-center">
            <h2 className="mb-2 text-lg font-semibold text-gray-700 md:text-xl sm:mb-0">Attendance Trends</h2>
            <div className="flex space-x-2">
                {/* 4. UPDATED: Buttons now change state and have dynamic styles */}
                <button onClick={() => setTimeframe('weekly')} className={getButtonStyle('weekly')}>
                  Weekly
                </button>
                <button onClick={() => setTimeframe('monthly')} className={getButtonStyle('monthly')}>
                  Monthly
                </button>
            </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          {/* 5. UPDATED: The chart now uses the dynamic chartData variable */}
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip wrapperClassName="!bg-white !border-gray-200 !rounded-lg !shadow-lg" />
            <Legend />
            <Bar dataKey="totalStrength" fill="#A5B4FC" name="Total Strength" radius={[4, 4, 0, 0]} />
            <Bar dataKey="present" fill="#4F46E5" name="Students Present" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="p-4 bg-white rounded-lg shadow-md md:p-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-700 md:text-xl">Active vs. Inactive Users</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={userData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} md:outerRadius={120} label>
                {userData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="p-4 bg-white rounded-lg shadow-md md:p-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-700 md:text-xl">Most Popular</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-600">Top Classes</h3>
              <ul className="mt-2 text-gray-600 list-disc list-inside">
                <li>Morning Vinyasa Flow</li>
                <li>Advanced Power Yoga</li>
                <li>Evening Restorative Yoga</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-600">Top Diet Plans</h3>
              <ul className="mt-2 text-gray-600 list-disc list-inside">
                <li>7-Day Detox Plan</li>
                <li>High-Protein Yogi Diet</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;