import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faChevronLeft } from '@fortawesome/free-solid-svg-icons';

const FocusLayout = ({ children, sidebarContent, title }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen bg-slate-100 dark:bg-navy-900 overflow-hidden">
            {/* Sidebar - Desktop */}
            <aside
                className={`bg-white dark:bg-navy-800 border-r border-slate-200 dark:border-navy-700 flex-shrink-0 transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-80' : 'w-0'
                    } hidden md:flex flex-col relative`}
            >
                <div className={`flex flex-col h-full ${isSidebarOpen ? 'opacity-100' : 'opacity-0'} transition-opacity duration-200`}>
                    {/* Sidebar Header */}
                    <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-navy-700">
                        <Link to="/" className="text-sm font-semibold text-gray-500 hover:text-accent-500 flex items-center gap-2">
                            <FontAwesomeIcon icon={faChevronLeft} /> Back
                        </Link>
                        <h2 className="font-bold text-navy-900 dark:text-white truncate max-w-[150px]" title={title}>{title}</h2>
                    </div>

                    {/* Sidebar Content (Scrollable) */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                        {sidebarContent}
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header (Mobile + Desktop Toggle) */}
                <header className="h-16 bg-white dark:bg-navy-800 border-b border-slate-200 dark:border-navy-700 flex items-center px-4 justify-between flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-700 text-slate-600 dark:text-slate-300 transition-colors focus-visible:ring-2 focus-visible:ring-accent-500 focus:outline-none"
                            aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
                            title={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
                            aria-expanded={isSidebarOpen}
                        >
                            <FontAwesomeIcon icon={isSidebarOpen ? faTimes : faBars} />
                        </button>
                        <h1 className="font-bold text-lg text-navy-900 dark:text-white md:hidden truncate max-w-[200px]">{title}</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Use global theme toggle later if needed, or user profile */}
                        <Link to="/" className="text-sm font-medium text-accent-500 hover:text-accent-600 md:hidden">
                            Exit
                        </Link>
                    </div>
                </header>

                {/* Content Body */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
                    {children}
                </main>
            </div>

            {/* Mobile Sidebar Overlay */}
        </div>
    );
};

export default FocusLayout;
