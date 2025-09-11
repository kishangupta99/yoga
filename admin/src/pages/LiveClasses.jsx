import React from 'react';

const LiveClasses = () => {
  // Dummy data - you will replace this with data from your backend
  const classes = [
    { id: 1, title: 'Morning Vinyasa Flow', link: 'https://zoom.us/j/12345', date: '2025-09-11', time: '07:00 AM' },
    { id: 2, title: 'Evening Restorative Yoga', link: 'https://zoom.us/j/67890', date: '2025-09-11', time: '08:00 PM' },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">Manage Live Classes</h1>

      <div className="p-4 mb-8 bg-white rounded-lg shadow-md md:p-6">
        <h2 className="mb-4 text-xl font-semibold">Add New Class Link</h2>
        <form className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Class Title</label>
            <input type="text" id="title" className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label htmlFor="link" className="block text-sm font-medium text-gray-700">Class URL (Zoom, Meet, etc.)</label>
            <input type="url" id="link" className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
              <input type="date" id="date" className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700">Time</label>
              <input type="time" id="time" className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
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
                <tr key={c.id} className="border-b">
                  <td className="px-6 py-3">{c.title}</td>
                  <td className="px-6 py-3">{c.date} at {c.time}</td>
                  <td className="flex px-6 py-3 space-x-2">
                    <button className="text-blue-500 hover:underline">Edit</button>
                    <button className="text-red-500 hover:underline">Delete</button>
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