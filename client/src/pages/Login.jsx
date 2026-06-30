import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';

const Login = () => {
    const [email, setEmail] = useState('sakthiram1704@gmail.com');
    const [password, setPassword] = useState('111206');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await login(email, password);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="min-h-screen flex bg-gray-50">
            {/* Left side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 lg:p-24 bg-white relative">
                <div className="w-full max-w-md">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="mb-10">
                            <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">Welcome Back</h1>
                            <p className="text-gray-500 text-[17px]">Please enter your details to access your dashboard.</p>
                        </div>

                        {error && (
                            <div className="bg-red-50 border-l-4 border-danger text-danger px-4 py-4 rounded-md mb-8 flex items-center font-medium">
                                <span className="mr-2">⚠️</span> {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-[15px] font-semibold text-gray-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <FiMail className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input 
                                        type="email" 
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200 text-gray-800 text-[15px]"
                                        placeholder="admin@edumentor.com"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-[15px] font-semibold text-gray-700">Password</label>
                                    <a href="#" className="text-[14px] font-semibold text-primary hover:text-primary/80 transition-colors">Forgot password?</a>
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <FiLock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input 
                                        type="password" 
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200 text-gray-800 text-[15px]"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>
                            
                            <div className="flex items-center pt-2">
                                <input type="checkbox" id="remember" className="w-5 h-5 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary" />
                                <label htmlFor="remember" className="ml-3 text-[15px] font-medium text-gray-600">Remember for 30 days</label>
                            </div>

                            <button type="submit" className="w-full py-4 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-[16px] shadow-lg shadow-blue-600/30 transition-all duration-300 flex justify-center items-center group active:scale-[0.98]">
                                Sign In
                                <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>

                    </motion.div>
                </div>
            </div>

            {/* Right side - Image/Gradient */}
            <div className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-primary via-[#4F46E5] to-secondary overflow-hidden items-center justify-center">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary opacity-30 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
                
                <div className="relative z-10 px-12 text-center text-white max-w-2xl">
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
                        <div className="mb-8 flex justify-center">
                            <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl text-5xl">
                                🎓
                            </div>
                        </div>
                        <h2 className="text-5xl font-extrabold mb-6 leading-tight">EduMentor Pro</h2>
                        <p className="text-xl font-medium text-white/80 leading-relaxed mb-10">
                            The intelligent academic management platform. Monitor student performance, detect risks early, and provide personalized learning paths.
                        </p>
                        <div className="flex items-center justify-center space-x-4">
                            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 font-semibold shadow-lg">Data Driven</div>
                            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 font-semibold shadow-lg">AI Inspired</div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Login;
