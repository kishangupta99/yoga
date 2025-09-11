import React from 'react';

const TopHeader = ({ user, onMenuClick }) => {
  // Provide default fallback values to prevent errors before data loads
  const userName = user ? user.name : 'User';
  // FIXED: Changed user.pints to user.karmaPoints
  const karmaPoints = user ? user.karmaPoints : 0;

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between p-4 bg-white shadow-sm">
      <div className="flex items-center gap-x-3">
        <button onClick={onMenuClick} className="p-1 text-gray-700 rounded-full hover:bg-gray-100">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="http://www.w3.org/2000/svg" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
        <div>
          <p className="text-sm text-gray-500">Namaste</p>
          <h1 className="text-xl font-bold text-gray-800">{userName}</h1>
        </div>
      </div>
      <div className="bg-blue-100 text-blue-700 font-semibold px-3 py-1.5 rounded-full text-sm">
        {/* UPDATED: Text format changed as requested */}
        Karma Points: {karmaPoints}
      </div>
    </header>
  );
};

export default TopHeader;