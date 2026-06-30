import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAlertCircle, FiShield, FiAlertTriangle, FiSearch } from 'react-icons/fi';

const Analytics = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState(null); // 'High', 'Medium', 'Low'

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/students', config);
                setStudents(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchStudents();
    }, []);

    const highRiskStudents = students.filter(s => s.riskLevel === 'High');
    const mediumRiskStudents = students.filter(s => s.riskLevel === 'Medium');
    const safeZoneStudents = students.filter(s => s.riskLevel === 'Low');

    const handleCategoryClick = (category) => {
        if (activeCategory === category) {
            setActiveCategory(null); // Toggle off
        } else {
            setActiveCategory(category);
        }
    };

    const getActiveStudents = () => {
        if (activeCategory === 'High') return highRiskStudents;
        if (activeCategory === 'Medium') return mediumRiskStudents;
        if (activeCategory === 'Low') return safeZoneStudents;
        return [];
    };

    const activeStudents = getActiveStudents();

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">Analytics</h2>
                <p className="text-gray-500 mt-1 text-[15px]">Analyze academic performance and identify at-risk students for early intervention.</p>
            </div>

            {/* Risk Category Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCategoryClick('High')}
                    className={`cursor-pointer rounded-2xl p-6 shadow-md transition-all duration-300 relative overflow-hidden border-2 ${
                        activeCategory === 'High' ? 'bg-red-50 border-red-500 shadow-red-200' : 'bg-white border-transparent hover:border-red-200'
                    }`}
                >
                    <div className="flex justify-between items-start z-10 relative">
                        <div>
                            <p className="text-red-600 font-bold text-lg mb-1">High Risk</p>
                            <p className="text-3xl font-extrabold text-gray-800">{highRiskStudents.length}</p>
                            <p className="text-sm text-gray-500 mt-2">Requires immediate attention</p>
                        </div>
                        <div className="p-3 bg-red-100 rounded-xl text-red-600">
                            <FiAlertCircle className="text-3xl" />
                        </div>
                    </div>
                </motion.div>

                <motion.div 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCategoryClick('Medium')}
                    className={`cursor-pointer rounded-2xl p-6 shadow-md transition-all duration-300 relative overflow-hidden border-2 ${
                        activeCategory === 'Medium' ? 'bg-orange-50 border-orange-500 shadow-orange-200' : 'bg-white border-transparent hover:border-orange-200'
                    }`}
                >
                    <div className="flex justify-between items-start z-10 relative">
                        <div>
                            <p className="text-orange-500 font-bold text-lg mb-1">Medium Risk</p>
                            <p className="text-3xl font-extrabold text-gray-800">{mediumRiskStudents.length}</p>
                            <p className="text-sm text-gray-500 mt-2">Needs monitoring & support</p>
                        </div>
                        <div className="p-3 bg-orange-100 rounded-xl text-orange-500">
                            <FiAlertTriangle className="text-3xl" />
                        </div>
                    </div>
                </motion.div>

                <motion.div 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCategoryClick('Low')}
                    className={`cursor-pointer rounded-2xl p-6 shadow-md transition-all duration-300 relative overflow-hidden border-2 ${
                        activeCategory === 'Low' ? 'bg-green-50 border-green-500 shadow-green-200' : 'bg-white border-transparent hover:border-green-200'
                    }`}
                >
                    <div className="flex justify-between items-start z-10 relative">
                        <div>
                            <p className="text-green-600 font-bold text-lg mb-1">Safe Zone</p>
                            <p className="text-3xl font-extrabold text-gray-800">{safeZoneStudents.length}</p>
                            <p className="text-sm text-gray-500 mt-2">Performing well academically</p>
                        </div>
                        <div className="p-3 bg-green-100 rounded-xl text-green-600">
                            <FiShield className="text-3xl" />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Student List Section */}
            <AnimatePresence mode="wait">
                {activeCategory && (
                    <motion.div 
                        key="student-list"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
                    >
                        <div className={`p-5 border-b flex justify-between items-center ${
                            activeCategory === 'High' ? 'bg-red-50 border-red-100' : 
                            activeCategory === 'Medium' ? 'bg-orange-50 border-orange-100' : 
                            'bg-green-50 border-green-100'
                        }`}>
                            <h3 className={`text-lg font-bold ${
                                activeCategory === 'High' ? 'text-red-700' : 
                                activeCategory === 'Medium' ? 'text-orange-700' : 
                                'text-green-700'
                            }`}>
                                {activeCategory === 'Low' ? 'Safe Zone' : `${activeCategory} Risk`} Students ({activeStudents.length})
                            </h3>
                            <button onClick={() => setActiveCategory(null)} className="text-gray-500 hover:text-gray-800 font-medium text-sm">
                                Close View
                            </button>
                        </div>
                        
                        <div className="overflow-x-auto max-h-[500px]">
                            <table className="w-full text-left border-collapse">
                                <thead className="sticky top-0 bg-white shadow-sm z-10">
                                    <tr className="text-gray-600 text-[14px]">
                                        <th className="px-6 py-4 font-bold border-b border-gray-100">Name</th>
                                        <th className="px-6 py-4 font-bold border-b border-gray-100">Roll No</th>
                                        <th className="px-6 py-4 font-bold border-b border-gray-100">CGPA</th>
                                        <th className="px-6 py-4 font-bold border-b border-gray-100">Attendance</th>
                                        <th className="px-6 py-4 font-bold border-b border-gray-100">Action Required</th>
                                    </tr>
                                </thead>
                                <tbody className="text-[14px]">
                                    {activeStudents.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="text-center py-10 text-gray-500">
                                                No students found in this category.
                                            </td>
                                        </tr>
                                    ) : (
                                        activeStudents.map((student) => (
                                            <tr key={student._id} className="border-b border-gray-50 hover:bg-gray-50/80 transition-colors">
                                                <td className="px-6 py-4 font-bold text-gray-800">{student.name}</td>
                                                <td className="px-6 py-4 text-gray-600">{student.rollNumber}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`font-bold ${student.cgpa < 6.0 ? 'text-red-600' : student.cgpa < 7.5 ? 'text-orange-500' : 'text-green-600'}`}>
                                                        {student.cgpa}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`font-bold ${student.attendancePercentage < 60 ? 'text-red-600' : student.attendancePercentage < 75 ? 'text-orange-500' : 'text-green-600'}`}>
                                                        {student.attendancePercentage}%
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {activeCategory === 'High' ? (
                                                        <span className="text-red-600 text-xs font-semibold uppercase tracking-wider bg-red-100 px-2 py-1 rounded">Urgent Meeting</span>
                                                    ) : activeCategory === 'Medium' ? (
                                                        <span className="text-orange-500 text-xs font-semibold uppercase tracking-wider bg-orange-100 px-2 py-1 rounded">Counseling</span>
                                                    ) : (
                                                        <span className="text-green-600 text-xs font-semibold uppercase tracking-wider bg-green-100 px-2 py-1 rounded">Keep it up</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Analytics;
