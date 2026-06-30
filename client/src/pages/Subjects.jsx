import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2, FiX, FiSearch } from 'react-icons/fi';

const Subjects = () => {
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('All');

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentSubjectId, setCurrentSubjectId] = useState(null);

    // Form state
    const [formData, setFormData] = useState({
        subjectName: '',
        subjectCode: '',
        department: 'CS',
        semester: 1,
        credits: 4,
        facultyName: ''
    });

    const fetchSubjects = async () => {
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/subjects', config);
            setSubjects(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubjects();
    }, []);

    const handleSearch = (e) => setSearchQuery(e.target.value);
    const handleDepartmentFilter = (e) => setDepartmentFilter(e.target.value);

    const filteredSubjects = subjects.filter(subject => {
        const matchesSearch = subject.subjectName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              subject.subjectCode.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDept = departmentFilter === 'All' || subject.department === departmentFilter;
        return matchesSearch && matchesDept;
    });

    const openAddModal = () => {
        setIsEditMode(false);
        setFormData({
            subjectName: '', subjectCode: '', department: 'CS',
            semester: 1, credits: 4, facultyName: ''
        });
        setIsModalOpen(true);
    };

    const openEditModal = (subject) => {
        setIsEditMode(true);
        setCurrentSubjectId(subject._id);
        setFormData({
            subjectName: subject.subjectName, 
            subjectCode: subject.subjectCode, 
            department: subject.department, 
            semester: subject.semester, 
            credits: subject.credits, 
            facultyName: subject.facultyName || ''
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if(window.confirm('Are you sure you want to delete this subject?')) {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                await axios.delete(`http://localhost:5000/api/subjects/${id}`, config);
                fetchSubjects(); // Refresh list
            } catch (error) {
                alert('Error deleting subject');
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
                await axios.put(`http://localhost:5000/api/subjects/${currentSubjectId}`, formData, config);
            } else {
                await axios.post('http://localhost:5000/api/subjects', formData, config);
            }
            
            setIsModalOpen(false);
            fetchSubjects();
        } catch (error) {
            alert(error.response?.data?.message || 'Error saving subject');
        }
    };

    const departments = ['CS', 'IT', 'ECE', 'MECH'];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Subject Management</h2>
                
                <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                        <FiSearch className="absolute left-3 top-3 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search subjects..." 
                            value={searchQuery}
                            onChange={handleSearch}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    
                    <select 
                        value={departmentFilter} 
                        onChange={handleDepartmentFilter}
                        className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="All">All Departments</option>
                        {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>

                    <button 
                        onClick={openAddModal}
                        className="flex items-center whitespace-nowrap px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-all active:scale-[0.98]"
                    >
                        <FiPlus className="mr-2" /> Add Subject
                    </button>
                </div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {loading ? (
                    <div className="col-span-full text-center py-8 text-gray-500 font-medium">Loading records...</div>
                ) : filteredSubjects.length === 0 ? (
                    <div className="col-span-full text-center py-8 text-gray-500 font-medium">No subjects found. Add some!</div>
                ) : (
                    filteredSubjects.map((subject) => (
                        <div key={subject._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl transition-all border-t-4 border-t-blue-500">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800">{subject.subjectName}</h3>
                                    <p className="text-sm font-semibold text-blue-600 mt-1">{subject.subjectCode}</p>
                                </div>
                                <div className="flex space-x-2">
                                    <button onClick={() => openEditModal(subject)} className="text-orange-500 hover:bg-orange-50 p-2 rounded-lg transition-colors" title="Edit"><FiEdit /></button>
                                    <button onClick={() => handleDelete(subject._id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors" title="Delete"><FiTrash2 /></button>
                                </div>
                            </div>
                            <div className="space-y-2 text-sm text-gray-600 mt-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                <p className="flex justify-between"><span className="font-semibold text-gray-700">Department:</span> <span>{subject.department}</span></p>
                                <p className="flex justify-between"><span className="font-semibold text-gray-700">Semester:</span> <span>{subject.semester}</span></p>
                                <p className="flex justify-between"><span className="font-semibold text-gray-700">Credits:</span> <span>{subject.credits}</span></p>
                                <p className="flex justify-between"><span className="font-semibold text-gray-700">Faculty:</span> <span>{subject.facultyName || 'Unassigned'}</span></p>
                            </div>
                        </div>
                    ))
                )}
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
                            className="bg-white rounded-2xl shadow-xl w-full max-w-xl overflow-hidden max-h-[90vh] flex flex-col"
                        >
                            <div className="flex justify-between items-center p-6 border-b border-gray-100">
                                <h3 className="text-xl font-bold text-gray-800">
                                    {isEditMode ? 'Edit Subject' : 'Add New Subject'}
                                </h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                                    <FiX className="text-2xl" />
                                </button>
                            </div>
                            
                            <div className="p-6 overflow-y-auto">
                                <form id="subjectForm" onSubmit={handleFormSubmit} className="space-y-5">
                                    <div>
                                        <label className="block text-[15px] font-bold text-gray-700 mb-1">Subject Name <span className="text-red-500">*</span></label>
                                        <input type="text" name="subjectName" value={formData.subjectName} onChange={handleFormChange} required className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Data Structures" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-[15px] font-bold text-gray-700 mb-1">Subject Code <span className="text-red-500">*</span></label>
                                            <input type="text" name="subjectCode" value={formData.subjectCode} onChange={handleFormChange} required className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. CS301" />
                                        </div>
                                        <div>
                                            <label className="block text-[15px] font-bold text-gray-700 mb-1">Department <span className="text-red-500">*</span></label>
                                            <select name="department" value={formData.department} onChange={handleFormChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                                {departments.map(dept => (
                                                    <option key={dept} value={dept}>{dept}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-[15px] font-bold text-gray-700 mb-1">Semester <span className="text-red-500">*</span></label>
                                            <input type="number" name="semester" min="1" max="8" value={formData.semester} onChange={handleFormChange} required className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                        </div>
                                        <div>
                                            <label className="block text-[15px] font-bold text-gray-700 mb-1">Credits <span className="text-red-500">*</span></label>
                                            <input type="number" name="credits" min="1" max="6" value={formData.credits} onChange={handleFormChange} required className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[15px] font-bold text-gray-700 mb-1">Faculty Name</label>
                                        <input type="text" name="facultyName" value={formData.facultyName} onChange={handleFormChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Prof. Alan Turing" />
                                    </div>
                                </form>
                            </div>
                            
                            <div className="p-6 border-t border-gray-100 flex justify-end space-x-3 bg-gray-50">
                                <button onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-lg font-bold text-gray-600 hover:bg-gray-200 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" form="subjectForm" className="px-5 py-2.5 rounded-lg font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-md transition-colors">
                                    {isEditMode ? 'Update Subject' : 'Save Subject'}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Subjects;
