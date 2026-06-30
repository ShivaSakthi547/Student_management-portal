import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiSave, FiUser, FiAward, FiBookOpen } from 'react-icons/fi';

const AcademicPerformance = () => {
    const [students, setStudents] = useState([]);
    const [subjects, setSubjects] = useState([]);
    
    const [selectedStudentId, setSelectedStudentId] = useState('');
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [studentSubjects, setStudentSubjects] = useState([]);
    
    // Mapping of subjectId to gradePoint (0-10)
    const [gradesData, setGradesData] = useState({});
    
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                
                const [studentsRes, subjectsRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/students', config),
                    axios.get('http://localhost:5000/api/subjects', config)
                ]);
                
                setStudents(studentsRes.data);
                setSubjects(subjectsRes.data);
            } catch (error) {
                console.error("Error fetching data", error);
            }
        };
        fetchInitialData();
    }, []);

    const handleStudentSelect = async (e) => {
        const studentId = e.target.value;
        setSelectedStudentId(studentId);
        setSuccessMessage('');
        setErrorMessage('');
        
        if (!studentId) {
            setSelectedStudent(null);
            setStudentSubjects([]);
            setGradesData({});
            return;
        }

        const student = students.find(s => s._id === studentId);
        setSelectedStudent(student);

        // Filter subjects based on student department and semester
        const relevantSubjects = subjects.filter(sub => 
            sub.department === student.department && sub.semester === student.semester
        );
        setStudentSubjects(relevantSubjects);

        // Fetch existing grades for this student
        try {
            setLoading(true);
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            
            const { data } = await axios.get(`http://localhost:5000/api/grades/${studentId}/${student.semester}`, config);
            
            // Map existing grades to state
            const initialGrades = {};
            data.forEach(grade => {
                initialGrades[grade.subjectId._id || grade.subjectId] = grade.gradePoints;
            });
            setGradesData(initialGrades);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const handleGradeChange = (subjectId, value) => {
        setGradesData(prev => ({
            ...prev,
            [subjectId]: parseFloat(value) || 0
        }));
    };

    const handleSaveGrades = async () => {
        if (!selectedStudent) return;
        
        // Prepare payload
        const gradesPayload = studentSubjects.map(sub => ({
            subjectId: sub._id,
            gradePoints: gradesData[sub._id] !== undefined ? gradesData[sub._id] : 0
        }));

        try {
            setLoading(true);
            setSuccessMessage('');
            setErrorMessage('');
            
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            
            const payload = {
                studentId: selectedStudent._id,
                semester: selectedStudent.semester,
                grades: gradesPayload
            };

            const { data } = await axios.post('http://localhost:5000/api/grades', payload, config);
            
            // Update the local student's CGPA so the UI reflects it immediately
            setSelectedStudent(prev => ({
                ...prev,
                cgpa: data.calculatedCgpa,
                riskLevel: data.riskLevel
            }));

            // Update main students list
            setStudents(prevStudents => prevStudents.map(s => 
                s._id === selectedStudent._id ? { ...s, cgpa: data.calculatedCgpa, riskLevel: data.riskLevel } : s
            ));
            
            setSuccessMessage(`Grades saved! New Semester CGPA: ${data.calculatedCgpa}`);
            setLoading(false);
        } catch (error) {
            setErrorMessage(error.response?.data?.message || 'Error saving grades');
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">Academic Performance Entry</h2>
                <p className="text-gray-500 mt-1 text-[15px]">Select a student and enter their grade points to calculate CGPA.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <label className="block text-[15px] font-bold text-gray-700 mb-2">Select Student</label>
                <select 
                    value={selectedStudentId} 
                    onChange={handleStudentSelect}
                    className="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-[15px]"
                >
                    <option value="">-- Choose a Student --</option>
                    {students.map(s => (
                        <option key={s._id} value={s._id}>{s.rollNumber} - {s.name} ({s.department}, Sem {s.semester})</option>
                    ))}
                </select>
            </div>

            {selectedStudent && (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                >
                    {/* Student Info Card */}
                    <div className="lg:col-span-1 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden h-fit">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
                        <h3 className="text-xl font-bold mb-6 flex items-center"><FiUser className="mr-2" /> Student Details</h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-blue-200 text-sm font-medium">Name</p>
                                <p className="text-xl font-bold">{selectedStudent.name}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-blue-200 text-sm font-medium">Roll Number</p>
                                    <p className="font-semibold">{selectedStudent.rollNumber}</p>
                                </div>
                                <div>
                                    <p className="text-blue-200 text-sm font-medium">Department</p>
                                    <p className="font-semibold">{selectedStudent.department}</p>
                                </div>
                                <div>
                                    <p className="text-blue-200 text-sm font-medium">Semester</p>
                                    <p className="font-semibold">{selectedStudent.semester}</p>
                                </div>
                                <div>
                                    <p className="text-blue-200 text-sm font-medium">Current CGPA</p>
                                    <p className="font-bold text-yellow-300 text-lg">{selectedStudent.cgpa}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Grade Entry Form */}
                    <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center border-b pb-4"><FiBookOpen className="mr-2 text-blue-600" /> Enter Grade Points</h3>
                        
                        {successMessage && <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-6 border border-green-200 font-medium flex items-center"><FiAward className="mr-2 text-xl"/> {successMessage}</div>}
                        {errorMessage && <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6 border border-red-200">{errorMessage}</div>}

                        {studentSubjects.length === 0 ? (
                            <p className="text-gray-500 py-4 text-center">No subjects found for this department and semester. Please add subjects first.</p>
                        ) : (
                            <div className="space-y-6">
                                <div className="grid grid-cols-12 gap-4 text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2">
                                    <div className="col-span-2">Code</div>
                                    <div className="col-span-6">Subject Name</div>
                                    <div className="col-span-2 text-center">Credits</div>
                                    <div className="col-span-2 text-center">Grade (0-10)</div>
                                </div>

                                {studentSubjects.map(sub => (
                                    <div key={sub._id} className="grid grid-cols-12 gap-4 items-center border-b border-gray-50 pb-4">
                                        <div className="col-span-2 font-semibold text-gray-600">{sub.subjectCode}</div>
                                        <div className="col-span-6 font-bold text-gray-800">{sub.subjectName}</div>
                                        <div className="col-span-2 text-center text-gray-500 font-medium">{sub.credits}</div>
                                        <div className="col-span-2">
                                            <input 
                                                type="number" 
                                                min="0" max="10" step="1"
                                                value={gradesData[sub._id] !== undefined ? gradesData[sub._id] : ''}
                                                onChange={(e) => handleGradeChange(sub._id, e.target.value)}
                                                className="w-full text-center px-2 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none font-bold text-blue-600"
                                            />
                                        </div>
                                    </div>
                                ))}

                                <div className="flex justify-end pt-4">
                                    <button 
                                        onClick={handleSaveGrades}
                                        disabled={loading}
                                        className={`flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all ${loading ? 'opacity-70 cursor-not-allowed' : 'active:scale-95'}`}
                                    >
                                        <FiSave className="mr-2" /> {loading ? 'Calculating...' : 'Calculate & Save CGPA'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default AcademicPerformance;
