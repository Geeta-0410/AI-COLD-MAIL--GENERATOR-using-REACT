import React from 'react';
import { NavLink } from 'react-router-dom';
import { DocumentTextIcon, HomeIcon } from '@heroicons/react/24/outline';

const Sidebar = () => {
    return (
        <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col hidden md:flex transition-colors">
            <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-700">
                <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400">MailGen AI</h1>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                        `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary-50 dark:bg-primary-900 text-primary-700 dark:text-primary-100' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'}`
                    }
                >
                    <HomeIcon className="w-5 h-5 mr-3" />
                    Dashboard
                </NavLink>
            </nav>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="text-xs text-center text-gray-500 dark:text-gray-400">
                    Built with React & MERN
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
