import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const EventRegistrationTracker = () => {
  const [registrations, setRegistrations] = useState({
    'Seth Leader': 35,
    'Edmund Bogen': 19,
    'Mark Wahl': 22,
    'Cliff Bernstein': 12
  });

  const [timeRemaining, setTimeRemaining] = useState({});

  const eventDate = new Date('2025-10-08T11:00:00-04:00'); // Eastern Time

  const COLORS = {
    'Seth Leader': '#ef4444',
    'Edmund Bogen': '#3b82f6',
    'Mark Wahl': '#10b981',
    'Cliff Bernstein': '#f59e0b'
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeRemaining({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const chartData = Object.entries(registrations).map(([name, value]) => ({
    name,
    value,
    percentage: ((value / getTotalRegistrations()) * 100).toFixed(1)
  }));

  const getTotalRegistrations = () => {
    return Object.values(registrations).reduce((sum, val) => sum + val, 0);
  };

  const handleUpdate = (host, newValue) => {
    const value = parseInt(newValue) || 0;
    setRegistrations(prev => ({
      ...prev,
      [host]: Math.max(0, value)
    }));
  };

  const sortedData = [...chartData].sort((a, b) => b.value - a.value);
  const leader = sortedData[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">Event Registration Tracker</h1>
          <p className="text-xl text-slate-300">October 8, 2025 • 11:00 AM ET</p>
        </div>

        {/* Countdown Timer */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white text-center mb-6">TIME UNTIL EVENT</h2>
          <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
            {Object.entries(timeRemaining).map(([unit, value]) => (
              <div key={unit} className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
                <div className="text-5xl font-bold text-white mb-2">{value || 0}</div>
                <div className="text-sm uppercase text-slate-200 font-semibold">{unit}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Stats */}
        <div className="bg-slate-800 rounded-2xl p-8 mb-8 shadow-2xl">
          <div className="grid grid-cols-2 gap-8">
            <div className="text-center">
              <div className="text-6xl font-bold text-white mb-2">{getTotalRegistrations()}</div>
              <div className="text-xl text-slate-300">Total Registered</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-green-400 mb-2">🏆</div>
              <div className="text-xl text-white font-semibold">{leader.name}</div>
              <div className="text-lg text-slate-300">{leader.value} attendees ({leader.percentage}%)</div>
            </div>
          </div>
        </div>

        {/* Pie Chart and Leaderboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Pie Chart */}
          <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-4 text-center">Registration Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Leaderboard */}
          <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-4">Leaderboard</h2>
            <div className="space-y-4">
              {sortedData.map((host, index) => (
                <div key={host.name} className="bg-slate-700 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`text-2xl font-bold ${
                      index === 0 ? 'text-yellow-400' :
                      index === 1 ? 'text-slate-300' :
                      index === 2 ? 'text-amber-600' : 'text-slate-400'
                    }`}>
                      #{index + 1}
                    </div>
                    <div>
                      <div className="text-white font-semibold">{host.name}</div>
                      <div className="text-sm text-slate-400">{host.percentage}% of total</div>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-white">{host.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Update Controls */}
        <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Update Registration Counts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(registrations).map(([host, count]) => (
              <div key={host} className="bg-slate-700 rounded-xl p-6">
                <label className="block text-white font-semibold mb-3">{host}</label>
                <input
                  type="number"
                  min="0"
                  value={count}
                  onChange={(e) => handleUpdate(host, e.target.value)}
                  className="w-full bg-slate-600 text-white text-2xl font-bold rounded-lg px-4 py-3 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="mt-3 text-center">
                  <div
                    className="inline-block w-6 h-6 rounded-full"
                    style={{ backgroundColor: COLORS[host] }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-center mt-6 text-sm">
            Update the numbers above to see the chart and leaderboard change in real-time
          </p>
        </div>
      </div>
    </div>
  );
};

export default EventRegistrationTracker;
