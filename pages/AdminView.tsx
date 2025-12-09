import React, { useState, useEffect } from 'react';
import { db } from '../services/mockDatabase';
import { geminiService } from '../services/geminiService';
import { Room } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Sparkles, Loader } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export const AdminView: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [occupancyData, setOccupancyData] = useState<any[]>([]);
  const [aiReport, setAiReport] = useState<string>("");
  const [loadingReport, setLoadingReport] = useState(false);
  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    // Load Data
    const rev = db.getRevenueData();
    const occ = db.getOccupancyData();
    const roomList = db.getRooms();

    setRevenueData(rev);
    setOccupancyData(occ);
    setRooms(roomList);

    // AI Analysis (Trigger only on dashboard load)
    if (activeTab === 'admin-dashboard') {
        setLoadingReport(true);
        geminiService.generateReportAnalysis(rev, occ).then(analysis => {
            setAiReport(analysis);
            setLoadingReport(false);
        });
    }
  }, [activeTab]);

  if (activeTab === 'admin-rooms') {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800">Room Management</h3>
                <button className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700">
                    + Add New Room
                </button>
            </div>
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Room #</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {rooms.map(r => (
                            <tr key={r.roomId}>
                                <td className="px-6 py-4 font-medium">{r.roomNumber}</td>
                                <td className="px-6 py-4">{r.type}</td>
                                <td className="px-6 py-4">${r.price}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${r.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                        {r.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
  }

  // Dashboard View
  return (
    <div className="space-y-8">
      {/* AI Insight Card */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl border border-indigo-100 shadow-sm">
        <div className="flex items-center space-x-2 mb-3">
            <Sparkles className="text-indigo-600" size={20} />
            <h3 className="text-lg font-bold text-indigo-900">AI Executive Summary</h3>
        </div>
        {loadingReport ? (
            <div className="flex items-center space-x-2 text-indigo-500">
                <Loader className="animate-spin" size={16} />
                <span>Generating insights from Gemini...</span>
            </div>
        ) : (
            <p className="text-indigo-800 leading-relaxed">{aiReport}</p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="text-lg font-bold text-gray-700 mb-4">Revenue Overview</h4>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="amount" fill="#567d74" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Occupancy Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="text-lg font-bold text-gray-700 mb-4">Current Occupancy</h4>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={occupancyData}
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label
                        >
                            {occupancyData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </div>
  );
};