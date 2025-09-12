import React, { useState, useEffect } from 'react';
import api from '../services/api'; // This import will now work correctly

const LiveClasses = () => {
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    link: '',
    date: '',
    time: ''
  });

  // Function to get all classes from the backend
  const fetchClasses = async () => {
    try {
      const res = await api.get('/classes');
      setClasses(res.data);
    } catch (err) {
      console.error("Could not fetch classes", err);
    }
  };

  // useEffect runs once when the page loads to fetch the initial class list
  useEffect(() => {
    fetchClasses();
  }, []);

  const { title, link, date, time } = formData;
  const onChange = e => setFormData({ ...formData, [e.target.id]: e.target.value });

  // Function to send new class data to the backend
  const onSubmit = async e => {
    e.preventDefault();
    try {
      await api.post('/classes', formData);
      alert('Class added successfully!');
      setFormData({ title: '', link: '', date: '', time: '' }); // Clear form
      fetchClasses(); // Refresh the list from the backend
    } catch (err) {
      alert('Failed to add class.');
      console.error(err);
    }
  };

  // Function to delete a class on the backend
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        await api.delete(`/classes/${id}`);
        alert('Class deleted.');
        fetchClasses(); // Refresh the list
      } catch (err) {
        alert('Failed to delete class.');
        console.error(err);
      }
    }
  };
  
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">Manage Live Classes</h1>

      <div className="p-4 mb-8 bg-white rounded-lg shadow-md md:p-6">
        <h2 className="mb-4 text-xl font-semibold">Add New Class Link</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Class Title</label>
            <input type="text" id="title" value={title} onChange={onChange} required className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label htmlFor="link" className="block text-sm font-medium text-gray-700">Class URL (Zoom, YouTube, etc.)</label>
            <input type="url" id="link" value={link} onChange={onChange} required className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
              <input type="date" id="date" value={date} onChange={onChange} required className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700">Time</label>
              <input type="time" id="time" value={time} onChange={onChange} required className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
          </div>
          <button type="submit" className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Add Class</button>
        </form>
      </div>

      <div className="p-4 bg-white rounded-lg shadow-md md:p-6">
        <h2 className="mb-4 text-xl font-semibold">Upcoming Classes</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs text-left sm:text-sm">Title</th>
                <th className="px-6 py-3 text-xs text-left sm:text-sm">Date & Time</th>
                <th className="px-6 py-3 text-xs text-left sm:text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {classes.map(c => (
                <tr key={c._id} className="border-b">
                  <td className="px-6 py-3">{c.title}</td>
                  <td className="px-6 py-3">{new Date(c.date).toLocaleDateString()} at {c.time}</td>
                  <td className="flex px-6 py-3 space-x-2">
                    <button onClick={() => handleDelete(c._id)} className="text-red-500 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LiveClasses;