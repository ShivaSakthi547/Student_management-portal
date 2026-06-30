import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { FiUser, FiMail, FiLock, FiBriefcase, FiArrowRight } from 'react-icons/fi';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Faculty'
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { register } = useContext(AuthContext);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await register(formData.name, formData.email, formData.password, formData.role);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="min-h-screen flex bg-gray-50">
            {/* Left side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 lg:p-24 bg-white relative overflow-y-auto">
                <div className="w-full max-w-md my-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="mb-10 mt-8">
                            <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">Create Account</h1>
                            <p className="text-gray-500 text-[17px]">Join EduMentor Pro to manage academics effectively.</p>
                        </div>

                        {error && (
                            <div className="bg-red-50 border-l-4 border-danger text-danger px-4 py-4 rounded-md mb-8 flex items-center font-medium">
                                <span className="mr-2">⚠️</span> {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-[15px] font-semibold text-gray-700 mb-2">Full Name</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <FiUser className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200 text-gray-800 text-[15px]"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[15px] font-semibold text-gray-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <FiMail className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200 text-gray-800 text-[15px]"
                                        placeholder="john@edumentor.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[15px] font-semibold text-gray-700 mb-2">Password</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <FiLock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input 
                                        type="password" 
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200 text-gray-800 text-[15px]"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[15px] font-semibold text-gray-700 mb-2">Role</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <FiBriefcase className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <select 
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200 text-gray-800 text-[15px] appearance-none"
                                    >
                                        <option value="Faculty">Faculty</option>
                                        <option value="Admin">Administrator</option>
                                    </select>
                                </div>
                            </div>
                            
                            <button type="submit" className="w-full mt-6 py-4 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-[16px] shadow-lg shadow-blue-600/30 transition-all duration-300 flex justify-center items-center group active:scale-[0.98]">
                                Create Account
                                <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>

                        <p className="mt-10 mb-8 text-center text-[15px] text-gray-600 font-medium">
                            Already have an account? <Link to="/login" className="text-primary font-bold hover:underline transition-all">Sign In</Link>
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Right side - Image/Gradient */}
            <div className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-secondary via-[#4F46E5] to-primary overflow-hidden items-center justify-center">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary opacity-30 rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
                
                <div className="relative z-10 px-12 text-center text-white max-w-2xl">
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
                        <div className="mb-8 flex justify-center">
                            <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl text-5xl">
                                🚀
                            </div>
                        </div>
                        <h2 className="text-5xl font-extrabold mb-6 leading-tight">Elevate Your Institution</h2>
                        <p className="text-xl font-medium text-white/80 leading-relaxed mb-10">
                            Join a community of forward-thinking educators. Streamline administrative tasks and focus on what truly matters: student success.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Register;
