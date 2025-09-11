import React from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const Header = ({ isSidebarOpen, toggleSidebar }) => {
  return (
    <header className="bg-white shadow-md md:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="text-xl font-bold text-gray-800">
          Yoga Admin
        </div>
        <button onClick={toggleSidebar} className="text-gray-600 focus:outline-none">
          {isSidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;