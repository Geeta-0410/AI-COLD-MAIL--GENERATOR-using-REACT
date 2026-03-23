import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ArrowLeftOnRectangleIcon } from '@heroicons/react/24/outline';
import ThemeSwitcher from './ThemeSwitcher';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6 shrink-0 transition-colors">
            <div className="text-lg font-medium text-gray-800 dark:text-gray-100 hidden md:block">
                Welcome back, {user?.name || 'User'}
            </div>
            {/* Mobile Title */}
            <div className="text-lg font-bold text-primary-600 dark:text-primary-400 md:hidden">
                MailGen AI
            </div>

            <div className="flex items-center space-x-4">
                <ThemeSwitcher />
                <button
                    onClick={logout}
                    className="flex items-center text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                >
                    <ArrowLeftOnRectangleIcon className="w-5 h-5 mr-1" />
                    <span className="text-sm font-medium">Logout</span>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
