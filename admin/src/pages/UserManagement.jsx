import React, { useState } from 'react';
import { FiEdit, FiTrash2, FiSlash } from 'react-icons/fi';
import Modal from '../components/Modal';

const UserManagement = () => {
  // Mock data - replace with API call
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', membership: 'Premium', joined: '2025-01-15', status: 'Active' },
    { id: 2, name: 'Bob Williams', email: 'bob@example.com', membership: 'Basic', joined: '2025-02-20', status: 'Active' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', membership: 'None', joined: '2025-03-10', status: 'Blocked' },
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', membership: 'Premium', joined: '2025-01-15', status: 'Active' },
    { id: 2, name: 'Bob Williams', email: 'bob@example.com', membership: 'Basic', joined: '2025-02-20', status: 'Active' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', membership: 'None', joined: '2025-03-10', status: 'Blocked' },
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', membership: 'Premium', joined: '2025-01-15', status: 'Active' },
    { id: 2, name: 'Bob Williams', email: 'bob@example.com', membership: 'Basic', joined: '2025-02-20', status: 'Active' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', membership: 'None', joined: '2025-03-10', status: 'Blocked' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };
  
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">User Management</h1>
      <div className="p-4 bg-white rounded-lg shadow-md md:p-6">
        
        {/* --- DESKTOP TABLE VIEW --- */}
        <div className="hidden md:block">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">Membership</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {users.map(user => (
                <tr key={user.id} className="border-b">
                  <td className="px-6 py-3">{user.name}</td>
                  <td className="px-6 py-3">{user.email}</td>
                  <td className="px-6 py-3">{user.membership}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>{user.status}</span>
                  </td>
                  <td className="px-6 py-3 text-center">
                    <div className="flex items-center justify-center space-x-4">
                      <button onClick={() => handleEdit(user)} className="text-blue-500 hover:text-blue-700"><FiEdit size={18} /></button>
                      <button className="text-yellow-600 hover:text-yellow-800"><FiSlash size={18} /></button>
                      <button className="text-red-500 hover:text-red-700"><FiTrash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* --- MOBILE CARD VIEW --- */}
        <div className="md:hidden">
          <div className="space-y-4">
            {users.map(user => (
              <div key={user.id} className="p-4 border rounded-lg bg-gray-50">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-lg font-bold text-gray-800">{user.name}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>{user.status}</span>
                </div>
                <div className="my-3 border-t"></div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Membership: <span className="font-semibold text-gray-800">{user.membership}</span>
                  </p>
                  <div className="flex items-center space-x-4">
                    <button onClick={() => handleEdit(user)} className="text-blue-500 hover:text-blue-700"><FiEdit size={20} /></button>
                    <button className="text-yellow-600 hover:text-yellow-800"><FiSlash size={20} /></button>
                    <button className="text-red-500 hover:text-red-700"><FiTrash2 size={20} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedUser && (
        <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={`Edit User: ${selectedUser.name}`}>
          {/* The modal form remains the same as it's already responsive */}
          <form className="space-y-4">
             <div>
                <label className="block text-sm font-medium">Membership Plan</label>
                <select defaultValue={selectedUser.membership} className="block w-full p-2 mt-1 border border-gray-300 rounded-md">
                    <option>None</option>
                    <option>Basic</option>
                    <option>Premium</option>
                </select>
             </div>
             <div>
                <label className="block text-sm font-medium">Assign Diet Plan</label>
                <select className="block w-full p-2 mt-1 border border-gray-300 rounded-md">
                    <option>None</option>
                    <option>7-Day Detox Plan</option>
                    <option>High-Protein Yogi Diet</option>
                </select>
             </div>
             <div className="flex justify-end pt-4 space-x-2">
                <button type="button" onClick={handleCloseModal} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">Cancel</button>
                <button type="submit" className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Save Changes</button>
             </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default UserManagement;