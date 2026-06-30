import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiX } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';

const Students = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialSearch = queryParams.get('search') || '';

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState(initialSearch);
    
    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentStudentId, setCurrentStudentId] = useState(null);
    
    // Form state
    const [formData, setFormData] = useState({
        name: '',
        rollNumber: '',
        email: '',
        phone: '',
        department: 'CS',
        batch: '2024',
        semester: 1,
        gender: 'Male',
        attendancePercentage: 100
    });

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

    useEffect(() => {
        fetchStudents();
    }, []);

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const search = queryParams.get('search');
        if (search !== null) {
            setSearchQuery(search);
        }
    }, [location.search]);

    const handleSearch = (e) => setSearchQuery(e.target.value);

    const filteredStudents = students.filter(student => 
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const openAddModal = () => {
        setIsEditMode(false);
        setFormData({
            name: '', rollNumber: '', email: '', phone: '', department: 'CS',
            batch: '2024', semester: 1, gender: 'Male', attendancePercentage: 100, cgpa: 10.0
        });
        setIsModalOpen(true);
    };

    const openEditModal = (student) => {
        setIsEditMode(true);
        setCurrentStudentId(student._id);
        setFormData({
            name: student.name, rollNumber: student.rollNumber, email: student.email,
            phone: student.phone, department: student.department, batch: student.batch,
            semester: student.semester, gender: student.gender, 
            attendancePercentage: student.attendancePercentage
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if(window.confirm('Are you sure you want to delete this student?')) {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                await axios.delete(`http://localhost:5000/api/students/${id}`, config);
                fetchStudents(); // Refresh
            } catch (error) {
                alert('Error deleting student');
            }
        }
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            
            if (isEditMode) {
                await axios.put(`http://localhost:5000/api/students/${currentStudentId}`, formData, config);
            } else {
                await axios.post('http://localhost:5000/api/students', formData, config);
            }
            
            setIsModalOpen(false);
            fetchStudents(); // Refresh
        } catch (error) {
            alert(error.response?.data?.message || 'Error saving student');
        }
    };

    const getRiskBadge = (level) => {
        switch(level) {
            case 'High': return <span className="px-3 py-1 text-xs font-bold rounded-full bg-red-100 text-red-700 border border-red-200">High Risk</span>;
            case 'Medium': return <span className="px-3 py-1 text-xs font-bold rounded-full bg-yellow-100 text-yellow-700 border border-yellow-200">Medium Risk</span>;
            case 'Low': return <span className="px-3 py-1 text-xs font-bold rounded-full bg-green-100 text-green-700 border border-green-200">Low Risk</span>;
            case 'Pending': return <span className="px-3 py-1 text-xs font-bold rounded-full bg-gray-100 text-gray-700 border border-gray-200">Pending</span>;
            default: return <span className="px-3 py-1 text-xs font-bold rounded-full bg-gray-100 text-gray-700 border border-gray-200">Pending</span>;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Student Management</h2>
                
                <div className="flex items-center space-x-4 w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                        <FiSearch className="absolute left-3 top-3 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search by name or ID..." 
                            value={searchQuery}
                            onChange={handleSearch}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button 
                        onClick={openAddModal}
                        className="flex items-center whitespace-nowrap px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-all active:scale-[0.98]"
                    >
                        <FiPlus className="mr-2" /> Add Student
                    </button>
                </div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                                <th className="px-6 py-4 font-bold">Name</th>
                                <th className="px-6 py-4 font-bold">Roll No</th>
                                <th className="px-6 py-4 font-bold">Dept</th>
                                <th className="px-6 py-4 font-bold">CGPA</th>
                                <th className="px-6 py-4 font-bold">Attendance</th>
                                <th className="px-6 py-4 font-bold">Risk</th>
                                <th className="px-6 py-4 font-bold text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {loading ? (
                                <tr><td colSpan="7" className="text-center py-8 text-gray-500 font-medium">Loading records...</td></tr>
                            ) : filteredStudents.length === 0 ? (
                                <tr><td colSpan="7" className="text-center py-8 text-gray-500 font-medium">No students found.</td></tr>
                            ) : (
                                filteredStudents.map((student) => (
                                    <tr key={student._id} className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-gray-800">{student.name}</td>
                                        <td className="px-6 py-4 text-gray-600">{student.rollNumber}</td>
                                        <td className="px-6 py-4 text-gray-600 font-medium">{student.department}</td>
                                        <td className="px-6 py-4 font-bold text-gray-800">{student.cgpa}</td>
                                        <td className="px-6 py-4 text-gray-600 font-medium">{student.attendancePercentage}%</td>
                                        <td className="px-6 py-4">{getRiskBadge(student.riskLevel)}</td>
                                        <td className="px-6 py-4 flex justify-center space-x-3">
                                            <button onClick={() => openEditModal(student)} className="text-orange-500 hover:text-orange-700 bg-orange-50 p-2 rounded-lg transition-colors" title="Edit"><FiEdit /></button>
                                            <button onClick={() => handleDelete(student._id)} className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-lg transition-colors" title="Delete"><FiTrash2 /></button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                    >
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col"
                        >
                            <div className="flex justify-between items-center p-6 border-b border-gray-100">
                                <h3 className="text-xl font-bold text-gray-800">
                                    {isEditMode ? 'Edit Student' : 'Register New Student'}
                                </h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                                    <FiX className="text-2xl" />
                                </button>
                            </div>
                            
                            <div className="p-6 overflow-y-auto">
                                <form id="studentForm" onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                                        <input type="text" name="name" value={formData.name} onChange={handleFormChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Roll Number</label>
                                        <input type="text" name="rollNumber" value={formData.rollNumber} onChange={handleFormChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                                        <input type="email" name="email" value={formData.email} onChange={handleFormChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Phone</label>
                                        <input type="text" name="phone" value={formData.phone} onChange={handleFormChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Department</label>
                                        <select name="department" value={formData.department} onChange={handleFormChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                                            <option value="CS">Computer Science</option>
                                            <option value="IT">Information Technology</option>
                                            <option value="ECE">Electronics</option>
                                            <option value="MECH">Mechanical</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Batch</label>
                                        <input type="text" name="batch" value={formData.batch} onChange={handleFormChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Semester</label>
                                        <input type="number" name="semester" min="1" max="8" value={formData.semester} onChange={handleFormChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Gender</label>
                                        <select name="gender" value={formData.gender} onChange={handleFormChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Attendance %</label>
                                        <input type="number" name="attendancePercentage" min="0" max="100" value={formData.attendancePercentage} onChange={handleFormChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                    </div>
                                </form>
                            </div>
                            
                            <div className="p-6 border-t border-gray-100 flex justify-end space-x-3 bg-gray-50">
                                <button onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-lg font-bold text-gray-600 hover:bg-gray-200 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" form="studentForm" className="px-5 py-2.5 rounded-lg font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-md transition-colors">
                                    {isEditMode ? 'Update Student' : 'Save Student'}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Students;
