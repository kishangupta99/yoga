import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiBarChart2, FiUsers, FiDollarSign, FiVideo, FiClock, FiFileText, FiHelpCircle, FiX } from 'react-icons/fi';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navLinkClasses = ({ isActive }) =>
    `flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700 rounded-lg transition-colors duration-200 ${
      isActive ? 'bg-gray-700 font-semibold' : ''
    }`;

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden ${isOpen ? 'block' : 'hidden'}`}
        onClick={toggleSidebar}
      ></div>

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 w-64 bg-gray-800 text-white transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
                   md:relative md:translate-x-0 transition-transform duration-300 ease-in-out z-30`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <span className="text-2xl font-bold">Yoga Admin</span>
          <button onClick={toggleSidebar} className="text-gray-400 hover:text-white md:hidden">
            <FiX size={24} />
          </button>
        </div>
        <nav className="p-4 space-y-2">
          <NavLink to="/analytics" className={navLinkClasses} onClick={toggleSidebar}>
            <FiBarChart2 className="mr-3" /> Analytics
          </NavLink>
          <NavLink to="/users" className={navLinkClasses} onClick={toggleSidebar}>
            <FiUsers className="mr-3" /> User Management
          </NavLink>
          <NavLink to="/financials" className={navLinkClasses} onClick={toggleSidebar}>
            <FiDollarSign className="mr-3" /> Financials
          </NavLink>
          <NavLink to="/live-classes" className={navLinkClasses} onClick={toggleSidebar}>
            <FiVideo className="mr-3" /> Live Classes
          </NavLink>
          {/* <NavLink to="/batch-timings" className={navLinkClasses} onClick={toggleSidebar}>
            <FiClock className="mr-3" /> Batch Timings
          </NavLink> */}
          <NavLink to="/resources" className={navLinkClasses} onClick={toggleSidebar}>
            <FiFileText className="mr-3" /> Resources
          </NavLink>
          <NavLink to="/faqs" className={navLinkClasses} onClick={toggleSidebar}>
            <FiHelpCircle className="mr-3" /> FAQs
          </NavLink>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;