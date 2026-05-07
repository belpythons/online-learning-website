import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faTimes,
  faChevronDown,
  faHome,
  faRoute,
  faGraduationCap,
  faComments,
  faInfoCircle,
  faBook,
  faSun,
  faMoon
} from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const { theme, toggleTheme, isDark } = useTheme();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobile = () => setIsOpen(!isOpen);
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const closeMobile = () => setIsOpen(false);

  const isActiveLink = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home', icon: faHome },
    { path: '/roadmap', label: 'Roadmap', icon: faRoute },
    { path: '/programs', label: 'Programs', icon: faGraduationCap },
    { path: '/documentaries', label: 'Documentaries', icon: faBook },
  ];

  const forumDropdownItems = [
    { path: '/forum', label: 'Community Forum' },
    { path: '/forum/discussions', label: 'Discussions' },
  ];

  return (
    <nav className="bg-white dark:bg-navy-900 shadow-lg sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <FontAwesomeIcon
                icon={faGraduationCap}
                className="text-2xl text-navy-800 dark:text-accent-500"
              />
              <div className="flex flex-col">
                <span className="font-bold text-lg text-gray-800 dark:text-white">
                  OLW
                </span>
                <span className="text-xs text-gray-500 dark:text-slate-400">
                  Online Learning
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActiveLink(link.path)
                    ? 'text-accent-500 bg-accent-50 dark:bg-navy-800'
                    : 'text-gray-700 dark:text-slate-300 hover:text-accent-500 hover:bg-gray-50 dark:hover:bg-navy-800'
                  }`}
              >
                <FontAwesomeIcon icon={link.icon} className="text-sm" />
                <span>{link.label}</span>
              </Link>
            ))}

            {/* Forum Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={toggleDropdown}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
                className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${location.pathname.startsWith('/forum')
                    ? 'text-accent-500 bg-accent-50 dark:bg-navy-800'
                    : 'text-gray-700 dark:text-slate-300 hover:text-accent-500 hover:bg-gray-50 dark:hover:bg-navy-800'
                  }`}
              >
                <FontAwesomeIcon icon={faComments} className="text-sm" />
                <span>Forum</span>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`text-xs transform transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-navy-800 rounded-md shadow-lg border border-gray-200 dark:border-navy-700 py-1 z-50">
                  {forumDropdownItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-navy-700 hover:text-accent-500"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/about"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActiveLink('/about')
                  ? 'text-accent-500 bg-accent-50 dark:bg-navy-800'
                  : 'text-gray-700 dark:text-slate-300 hover:text-accent-500 hover:bg-gray-50 dark:hover:bg-navy-800'
                }`}
            >
              <FontAwesomeIcon icon={faInfoCircle} className="text-sm" />
              <span>About Us</span>
            </Link>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-navy-800 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <FontAwesomeIcon
                icon={isDark ? faSun : faMoon}
                className={`text-lg transition-transform duration-300 ${isDark ? 'text-yellow-400 rotate-0' : 'text-navy-600 rotate-0'}`}
              />
            </button>

            <Link
              to="/programs"
              className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              Belajar Sekarang
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Theme Toggle - Mobile */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-navy-800 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <FontAwesomeIcon
                icon={isDark ? faSun : faMoon}
                className={`text-lg ${isDark ? 'text-yellow-400' : 'text-navy-600'}`}
              />
            </button>

            <button
              onClick={toggleMobile}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close mobile menu" : "Open mobile menu"}
              className="text-gray-700 dark:text-slate-300 hover:text-accent-500 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
            >
              <FontAwesomeIcon icon={isOpen ? faTimes : faBars} className="text-xl" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div id="mobile-menu" className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-navy-900 border-t border-gray-200 dark:border-navy-700">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMobile}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${isActiveLink(link.path)
                    ? 'text-accent-500 bg-accent-50 dark:bg-navy-800'
                    : 'text-gray-700 dark:text-slate-300 hover:text-accent-500 hover:bg-gray-50 dark:hover:bg-navy-800'
                  }`}
              >
                <FontAwesomeIcon icon={link.icon} />
                <span>{link.label}</span>
              </Link>
            ))}

            {forumDropdownItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMobile}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${isActiveLink(item.path)
                    ? 'text-accent-500 bg-accent-50 dark:bg-navy-800'
                    : 'text-gray-700 dark:text-slate-300 hover:text-accent-500 hover:bg-gray-50 dark:hover:bg-navy-800'
                  }`}
              >
                <FontAwesomeIcon icon={faComments} />
                <span>{item.label}</span>
              </Link>
            ))}

            <Link
              to="/about"
              onClick={closeMobile}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${isActiveLink('/about')
                  ? 'text-accent-500 bg-accent-50 dark:bg-navy-800'
                  : 'text-gray-700 dark:text-slate-300 hover:text-accent-500 hover:bg-gray-50 dark:hover:bg-navy-800'
                }`}
            >
              <FontAwesomeIcon icon={faInfoCircle} />
              <span>About Us</span>
            </Link>

            <Link
              to="/programs"
              onClick={closeMobile}
              className="block bg-accent-500 hover:bg-accent-600 text-white text-center px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 mt-4"
            >
              Belajar Sekarang
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
