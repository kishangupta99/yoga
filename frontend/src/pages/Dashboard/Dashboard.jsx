import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

// Import Components
import TopHeader from '../../components/Dashboard/TopHeader';
import BottomNav from '../../components/Dashboard/BottomNav';
import ProfileSidebar from '../../components/Dashboard/ProfileSidebar';

// Import Page Views
import HomePage from './HomePage';
import ResourcesPage from './ResourcesPage';
import ReferralPage from './ReferralPage';
import EditProfilePage from './EditProfilePage';

const Dashboard = () => {
  // State for live user data, loading, and errors
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // State for UI navigation
  const [currentView, setCurrentView] = useState('main'); 
  const [activeTab, setActiveTab] = useState('home');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const navigate = useNavigate();

  // Fetch user data from the backend when the component loads
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await api.get('/auth');
        setUser(response.data);
      } catch (err) {
        console.error("Failed to fetch user data:", err);
        setError('Your session has expired. Please log in again.');
        setTimeout(() => {
          localStorage.removeItem('token');
          navigate('/login');
        }, 2000);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  // New function to update the user state from a child component
  const handleProfileUpdate = (updatedUser) => {
    setUser(updatedUser);
  };

  // Main page renderer
  const renderMainPages = () => {
    switch (activeTab) {
      case 'resources':
        return <ResourcesPage />;
      case 'referral':
        return <ReferralPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen bg-slate-100">Loading your profile...</div>;
  }
  
  if (error) {
    return <div className="flex items-center justify-center h-screen text-red-600 bg-slate-100">{error}</div>;
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-slate-100 sm:p-8">
      <div className="w-full max-w-sm bg-white shadow-2xl rounded-2xl overflow-hidden relative h-[844px] max-h-[90vh]">
        
        <TopHeader user={user} onMenuClick={() => setIsProfileOpen(true)} />
        
        <main className="absolute inset-0 pt-20 pb-24 overflow-y-auto bg-slate-50">
          {currentView === 'editProfile' ? (
            <EditProfilePage 
              onBackClick={() => setCurrentView('main')} 
              onProfileUpdate={handleProfileUpdate}
            />
          ) : (
            renderMainPages()
          )}
        </main>
        
        {currentView === 'main' && (
          <BottomNav activePage={activeTab} setActivePage={setActiveTab} />
        )}
        
        <ProfileSidebar 
          user={user} 
          isOpen={isProfileOpen} 
          onClose={() => setIsProfileOpen(false)} 
          onViewProfileClick={() => setCurrentView('editProfile')}
        />
      </div>
    </div>
  );
};

export default Dashboard;