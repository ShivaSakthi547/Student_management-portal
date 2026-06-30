import React, { useContext, useState } from 'react';
import { FiBell, FiSearch, FiLogOut, FiMenu } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            const query = searchQuery.toLowerCase().trim();
            if (!query) return;
            
            if (query.includes('subject')) {
                navigate('/subjects');
            } else if (query.includes('report') || query.includes('performance') || query.includes('grade')) {
                navigate('/reports');
            } else if (query.includes('analytic') || query.includes('risk')) {
                navigate('/analytics');
            } else {
                navigate(`/students?search=${encodeURIComponent(query)}`);
            }
        }
    };

    return (
        <div className="h-20 bg-white border-b border-gray-200 sticky top-0 z-50 flex items-center justify-between px-8 shadow-sm">
            <div className="flex items-center w-1/2">
                <button className="md:hidden mr-4 text-gray-600 hover:text-primary transition-colors text-2xl">
                    <FiMenu />
                </button>
                <div className="flex items-center bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-300 rounded-xl px-5 py-2.5 w-full max-w-lg shadow-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary">
                    <FiSearch className="text-gray-400 mr-3 text-lg" />
                    <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearch}
                        placeholder="Search students, subjects, or reports... (Press Enter)" 
                        className="bg-transparent focus:outline-none w-full text-[15px] text-gray-700 placeholder-gray-400"
                    />
                </div>
            </div>

            <div className="flex items-center space-x-8">
                <button className="relative p-2 text-gray-500 hover:text-primary hover:bg-blue-50 rounded-full transition-all duration-200">
                    <FiBell className="text-[22px]" />
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-danger rounded-full border-2 border-white shadow-sm"></span>
                </button>
                
                <div className="h-8 w-px bg-gray-200 hidden md:block"></div>
                
                <div className="flex items-center space-x-4 cursor-pointer group">
                    <div className="text-right hidden md:block">
                        <p className="text-[15px] font-bold text-gray-800 leading-tight group-hover:text-primary transition-colors">{user?.name || 'Administrator'}</p>
                        <p className="text-[13px] font-medium text-gray-500">{user?.role || 'Super Admin'}</p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-lg group-hover:-translate-y-0.5 transition-all duration-200">
                        {user?.name?.charAt(0) || 'A'}
                    </div>
                </div>
                
                <button onClick={logout} className="p-2 text-gray-500 hover:text-danger hover:bg-red-50 rounded-full transition-all duration-200" title="Logout">
                    <FiLogOut className="text-[22px]" />
                </button>
            </div>
        </div>
    );
};

export default Navbar;
