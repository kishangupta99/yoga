import React, { useState, useEffect } from 'react';
import api from '../../services/api'; 
import Swal from 'sweetalert2';

const EditProfilePage = ({ onBackClick, onProfileUpdate }) => {
    const [formData, setFormData] = useState({
        name: '',
        birthYear: '',
        gender: '',
        city: '',
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const { name, birthYear, gender, city } = formData;

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const res = await api.get('/auth');
                setFormData({
                    name: res.data.name || '',
                    birthYear: res.data.birthYear || '',
                    gender: res.data.gender || '',
                    city: res.data.city || '',
                });
            } catch (err) {
                setError('Failed to fetch user data.');
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, []);

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await api.put('/auth/profile', formData);

            // Call the parent's function with the new user data
            onProfileUpdate(response.data);

            Swal.fire({
              title: 'Success!',
              text: 'Your profile has been updated.',
              icon: 'success',
              timer: 2000,
              showConfirmButton: false,
            }).then(() => {
              onBackClick();
            });

        } catch (err) {
            const errorMsg = err.response?.data?.errors?.[0]?.msg || 'Update failed. Please try again.';
            setError(errorMsg);
        }
    };

    if (loading) {
        return <div className="flex items-center justify-center w-full h-full">Loading Profile...</div>;
    }

    return (
        <div className="w-full h-full bg-gray-50">
            <div className="relative flex items-center justify-center p-4 bg-white shadow-sm">
                <button onClick={onBackClick} className="absolute p-2 transition-colors rounded-full left-4 hover:bg-gray-100">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 text-gray-700">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </button>
                <h2 className="text-xl font-bold text-gray-800">Edit Profile</h2>
            </div>
            
            <div className="p-4">
                <form onSubmit={handleUpdate} className="p-6 space-y-6 bg-white shadow-md rounded-xl">
                    <h3 className="text-lg font-bold text-gray-800">Personal Details</h3>

                    {error && <div className="p-3 text-sm text-red-700 bg-red-100 border-red-400 rounded-lg">{error}</div>}

                    <div>
                        <label htmlFor="name" className="block mb-1 text-sm font-medium text-gray-700">Name <span className="text-red-500">*</span></label>
                        <input type="text" name="name" id="name" value={name} onChange={onChange} required className="w-full p-3 text-black bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"/>
                    </div>
                    
                    <div>
                        <label htmlFor="birthYear" className="block mb-1 text-sm font-medium text-gray-700">Birth Year <span className="text-red-500">*</span></label>
                        <input type="text" name="birthYear" id="birthYear" placeholder="YYYY" value={birthYear} onChange={onChange} required className="w-full p-3 text-black bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"/>
                    </div>

                    <div>
                        <label htmlFor="gender" className="block mb-1 text-sm font-medium text-gray-700">Gender <span className="text-red-500">*</span></label>
                        <select name="gender" id="gender" value={gender} onChange={onChange} required className="w-full p-3 text-black bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <option value="">Select Your Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="city" className="block mb-1 text-sm font-medium text-gray-700">City <span className="text-red-500">*</span></label>
                        <input type="text" name="city" id="city" placeholder="Enter Your City" value={city} onChange={onChange} required className="w-full p-3 text-black bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"/>
                    </div>

                    <button type="submit" className="w-full p-3 font-bold text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700">Update</button>
                </form>
            </div>
        </div>
    );
};

export default EditProfilePage;