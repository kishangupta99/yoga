import React, { useRef, useState, useEffect } from 'react';
import api from '../../services/api'; // Make sure path is correct

const HomePage = () => {
  const attendanceRef = useRef(null);
  const [latestClass, setLatestClass] = useState(null);
  const [attendance, setAttendance] = useState({ history: [], total: 0 });
  const [user, setUser] = useState(null); // To get the user's referral code

  useEffect(() => {
    // Fetch the latest class link
    const fetchLatestClass = async () => {
      try {
        const res = await api.get('/classes/latest');
        setLatestClass(res.data);
      } catch (err) {
        console.log("No upcoming classes found.");
      }
    };
    
    // Fetch user's attendance data
    const fetchAttendance = async () => {
        try {
            const res = await api.get('/attendance/me');
            setAttendance(res.data);
        } catch (err) {
            console.error("Could not fetch attendance", err);
        }
    };

    // Fetch user data for referral code
    const fetchUser = async () => {
        try {
            const res = await api.get('/auth');
            setUser(res.data);
        } catch (err) {
            console.error("Could not fetch user data for referral", err);
        }
    };

    fetchLatestClass();
    fetchAttendance();
    fetchUser();
  }, []);

  const handleScrollToAttendance = () => {
    attendanceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  
  // Format date for batch timings display
  const formattedClassDate = latestClass ? new Date(latestClass.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : 'Not Scheduled';

  // Referral link
  const referralLink = user ? `${window.location.origin}/register?refcode=${user.referralCode}` : '';

  return (
    <div className="p-4 space-y-6">
      {/* Top Buttons Card */}
      <div className="p-4 space-y-4 bg-white shadow-md rounded-xl">
        <div className="grid grid-cols-2 gap-4">
          <a 
            href={latestClass ? latestClass.link : '#'} 
            target="_blank" 
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 p-3 font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg ${!latestClass ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <svg className="w-5 h-5 text-red-500" /*...*/><path d="..." /></svg>
            {latestClass ? 'Join Class' : 'No Class'}
          </a>
          <div className="flex flex-col items-center justify-center p-3 text-center bg-white border border-gray-200 rounded-lg">
            <span className="text-xs text-gray-500">Next Batch</span>
            <span className="text-sm font-semibold text-gray-700">
                {latestClass ? `${formattedClassDate}, ${latestClass.time}` : 'N/A'}
            </span>
          </div>
        </div>
        <button onClick={handleScrollToAttendance} className="... w-full ...">
          <svg className="w-5 h-5 text-green-500" /*...*/><path d="..." /></svg>
          Check My Attendance
        </button>
      </div>

      {/* Invite Friends Card */}
      <div className="p-4 space-y-4 bg-white shadow-md rounded-xl">
        <h3 className="text-lg font-bold">Invite Friends & Win Rewards</h3>
        {/* ... */}
        <div className="flex items-center justify-between p-3 border border-gray-300 border-dashed rounded-lg">
            <span className="text-sm text-gray-700 truncate">{referralLink}</span>
            <button onClick={() => navigator.clipboard.writeText(referralLink)} className="... text-blue-600">
                <svg /*...*/><path d="..." /></svg>Copy
            </button>
        </div>
        {/* ... */}
      </div>
      
      {/* ... How to Refer Card ... */}

      {/* Attendance Section */}
      <div ref={attendanceRef} className="p-6 space-y-4 bg-white shadow-md rounded-xl">
        <h3 className="text-lg font-bold">Track Your Attendance</h3>
        <div className="mt-4 space-y-2 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Days left in Challenge:</span>
            <span className="font-semibold text-gray-800">N/A</span>
          </div>
          <div className="flex justify-between">
            <span>Total Active Days:</span>
            <span className="font-semibold text-gray-800">{attendance.total} Days</span>
          </div>
        </div>
        {/* ... Rest of attendance UI ... */}
      </div>
    </div>
  );
};

export default HomePage;