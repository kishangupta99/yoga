import React, { useState } from 'react';
import { FiVideo, FiFileText, FiEdit, FiTrash2 } from 'react-icons/fi';

const Resources = () => {
  const [resourceType, setResourceType] = useState('video');

  const recentResources = [
    { id: 1, title: 'Advanced Vinyasa Techniques', type: 'Video', date: '2025-09-10' },
    { id: 2, title: '7-Day Detox Diet Plan', type: 'PDF', date: '2025-09-09' },
    { id: 3, title: 'Introduction to Meditation', type: 'Video', date: '2025-09-09' },
    { id: 4, title: 'Yoga Pose Guide for Beginners', type: 'PDF', date: '2025-09-08' },
    { id: 5, title: 'Breathing Exercises (Pranayama)', type: 'Video', date: '2025-09-07' },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">Manage Resources</h1>
      
      <div className="p-4 mb-8 bg-white rounded-lg shadow-md md:p-6">
        <h2 className="mb-4 text-xl font-semibold">Upload New Resource</h2>
        <form>
          <div className="mb-4">
            <label htmlFor="resourceType" className="block text-sm font-medium text-gray-700">Resource Type</label>
            <select 
              id="resourceType" 
              value={resourceType}
              onChange={(e) => setResourceType(e.target.value)}
              className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="video">Video Link</option>
              <option value="pdf">PDF File</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="resourceTitle" className="block text-sm font-medium text-gray-700">Title</label>
            <input type="text" id="resourceTitle" className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm" />
          </div>
          
          {resourceType === 'video' && (
            <div className="mb-4">
              <label htmlFor="videoLink" className="block text-sm font-medium text-gray-700">YouTube/Vimeo URL</label>
              <input type="url" id="videoLink" className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm" />
            </div>
          )}

          {resourceType === 'pdf' && (
            <div className="mb-4">
              <label htmlFor="pdfFile" className="block text-sm font-medium text-gray-700">Upload PDF</label>
              <input type="file" id="pdfFile" accept=".pdf" className="block w-full mt-1 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"/>
            </div>
          )}
          
          <button type="submit" className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Upload Resource</button>
        </form>
      </div>

      <div className="p-4 bg-white rounded-lg shadow-md md:p-6">
        <h2 className="mb-4 text-xl font-semibold">Recently Uploaded</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs text-left sm:text-sm">Title</th>
                <th className="px-6 py-3 text-xs text-left sm:text-sm">Type</th>
                <th className="px-6 py-3 text-xs text-left sm:text-sm">Date Added</th>
                <th className="px-6 py-3 text-xs text-center sm:text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {recentResources.map((resource) => (
                <tr key={resource.id} className="border-b">
                  <td className="px-6 py-4 font-medium">{resource.title}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${
                      resource.type === 'Video' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-red-100 text-red-800'
                    }`}>
                      {resource.type === 'Video' ? <FiVideo className="mr-1.5" /> : <FiFileText className="mr-1.5" />}
                      {resource.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">{resource.date}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center space-x-4">
                      <button className="text-blue-500 hover:text-blue-700"><FiEdit size={18} /></button>
                      <button className="text-red-500 hover:text-red-700"><FiTrash2 size={18} /></button>
                    </div>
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

export default Resources;