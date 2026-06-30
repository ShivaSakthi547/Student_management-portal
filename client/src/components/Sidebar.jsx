import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    FiHome, FiUsers, FiBook, FiPieChart, FiAlertTriangle, FiSettings, FiActivity 
} from 'react-icons/fi';

const Sidebar = () => {
    const menuItems = [
        { path: '/', name: 'Dashboard', icon: <FiHome /> },
        { path: '/students', name: 'Student Management', icon: <FiUsers /> },
        { path: '/subjects', name: 'Subject Management', icon: <FiBook /> },
        { path: '/analytics', name: 'Analytics', icon: <FiPieChart /> },
        { path: '/reports', name: 'Academic Performance', icon: <FiActivity /> }
    ];

    return (
        <motion.div 
            initial={{ x: -250 }}
            animate={{ x: 0 }}
            className="w-72 h-screen bg-[#0F172A] border-r border-gray-800 flex flex-col hidden md:flex sticky top-0 shadow-2xl"
        >
            <div className="flex items-center justify-center h-24 border-b border-gray-800">
                <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary mr-3 shadow-lg shadow-primary/30 flex items-center justify-center text-xl">🎓</span>
                    EduMentor Pro
                </h1>
            </div>
            <div className="flex flex-col flex-grow p-5 space-y-3 overflow-y-auto">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-4">Menu</p>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => 
                            `flex items-center px-4 py-3.5 rounded-xl transition-all duration-300 font-medium text-[15px] ${
                                isActive 
                                ? 'bg-primary/10 text-primary border border-primary/20 shadow-sm' 
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                            }`
                        }
                    >
                        <span className="mr-4 text-[22px]">{item.icon}</span>
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </div>
            

        </motion.div>
    );
};

export default Sidebar;
