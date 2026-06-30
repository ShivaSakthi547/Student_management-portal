import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiBook, FiBriefcase, FiAward } from 'react-icons/fi';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';

const dataStudentDist = [
  { name: 'CS', students: 400 },
  { name: 'IT', students: 300 },
  { name: 'ECE', students: 200 },
  { name: 'MECH', students: 150 },
];

const dataRisk = [
  { name: 'Low Risk', value: 600 },
  { name: 'Medium Risk', value: 300 },
  { name: 'High Risk', value: 100 },
];

const COLORS = ['#10B981', '#F59E0B', '#EF4444'];
const PIE_COLORS = ['#2563EB', '#7C3AED', '#EC4899', '#14B8A6'];

const StatCard = ({ title, value, icon, gradient, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ scale: 1.05 }}
        className={`rounded-2xl p-6 text-white shadow-lg ${gradient} relative overflow-hidden`}
    >
        <div className="relative z-10 flex justify-between items-center">
            <div>
                <p className="text-white/80 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-3xl font-bold">{value}</h3>
            </div>
            <div className="text-4xl opacity-80">{icon}</div>
        </div>
        {/* Decorative circle */}
        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
    </motion.div>
);

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
                <div className="text-sm text-gray-500">Welcome back, Admin!</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    title="Total Students" 
                    value="1,245" 
                    icon={<FiUsers />} 
                    gradient="bg-gradient-to-br from-blue-500 to-primary"
                    delay={0.1}
                />
                <StatCard 
                    title="Total Subjects" 
                    value="142" 
                    icon={<FiBook />} 
                    gradient="bg-gradient-to-br from-purple-500 to-secondary"
                    delay={0.2}
                />
                <StatCard 
                    title="Active Departments" 
                    value="6" 
                    icon={<FiBriefcase />} 
                    gradient="bg-gradient-to-br from-teal-400 to-emerald-500"
                    delay={0.3}
                />
                <StatCard 
                    title="Avg Semester Score" 
                    value="7.8" 
                    icon={<FiAward />} 
                    gradient="bg-gradient-to-br from-orange-400 to-pink-500"
                    delay={0.4}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                {/* Bar Chart */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="glass p-6 rounded-2xl"
                >
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Student Distribution</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dataStudentDist}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <RechartsTooltip cursor={{ fill: 'transparent' }} />
                                <Bar dataKey="students" fill="#2563EB" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Doughnut Chart */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="glass p-6 rounded-2xl"
                >
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Risk Category Analysis</h3>
                    <div className="h-72 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={dataRisk}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {dataRisk.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <RechartsTooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center space-x-4 mt-2">
                        {dataRisk.map((entry, index) => (
                            <div key={entry.name} className="flex items-center text-sm text-gray-600">
                                <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index] }}></span>
                                {entry.name}
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
