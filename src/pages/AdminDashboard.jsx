import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [bots, setBots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dataVersion, setDataVersion] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        if (activeTab === 'users') {
          const response = await api.get('/users');
          setUsers(response.data);
        } else if (activeTab === 'bots') {
          const response = await api.get('/chatbots/all');
          setBots(response.data.content);
        }
      } catch (err) {
        console.error(`Failed to fetch ${activeTab}:`, err);
        setError(`You do not have permission to view this page or the request failed.`);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeTab, dataVersion]);

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This may fail if the user owns any chatbots.')) {
      try {
        await api.delete(`/users/${userId}`);
        setDataVersion(v => v + 1);
      } catch (err) {
        console.error("Failed to delete user:", err);
        alert(err.response?.data?.message || 'Failed to delete user. They may own existing chatbots that must be deleted first.');
      }
    }
  };

  const handleDeleteBot = async (botId) => {
    if (window.confirm('Are you sure you want to delete this chatbot?')) {
      try {
        await api.delete(`/chatbots/${botId}`);
        setDataVersion(v => v + 1);
      } catch (err) {
        console.error("Failed to delete bot:", err);
        alert('Failed to delete the chatbot.');
      }
    }
  };

  return (
    <div className="min-h-screen text-white p-8">
      <nav className="mb-6 flex justify-between items-center">
        <h1 className="text-4xl font-bold">Admin Dashboard</h1>
        <Link to="/home" className="px-4 py-2 bg-green-600/70 text-white rounded-lg hover:bg-green-700/90 transition-transform transform hover:scale-105">
          &larr; To Main Dashboard
        </Link>
      </nav>

      <div className="mb-6 border-b border-white/20">
        <div className="flex space-x-8">
          <button 
            onClick={() => setActiveTab('users')}
            className={`py-4 px-1 border-b-2 font-medium text-lg transition-colors ${activeTab === 'users' ? 'border-green-400 text-green-300' : 'border-transparent text-gray-300 hover:text-white hover:border-gray-500'}`}
          >
            User Management
          </button>
          <button 
            onClick={() => setActiveTab('bots')}
            className={`py-4 px-1 border-b-2 font-medium text-lg transition-colors ${activeTab === 'bots' ? 'border-green-400 text-green-300' : 'border-transparent text-gray-300 hover:text-white hover:border-gray-500'}`}
          >
            Bot Oversight
          </button>
        </div>
      </div>

      {error && <p className="text-red-300 bg-red-500/20 p-3 rounded-md text-center mb-4">{error}</p>}
      
      {loading ? (
        <p className="text-center p-10 text-gray-300">Loading data...</p>
      ) : (
        <div className="bg-black/30 backdrop-blur-xl border border-white/10 p-6 rounded-xl shadow-lg animate-fade-in-up">
          {activeTab === 'users' && (
            <table className="w-full text-left table-auto">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="p-4 font-bold">ID</th>
                  <th className="p-4 font-bold">Username</th>
                  <th className="p-4 font-bold">Role</th>
                  <th className="p-4 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="p-4">{user.id}</td>
                    <td className="p-4">{user.username}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.role === 'ADMIN' ? 'bg-green-200/80 text-green-900' : 'bg-blue-200/80 text-blue-900'}`}>{user.role}</span>
                    </td>
                    <td className="p-4">
                      <button onClick={() => handleDeleteUser(user.id)} className="text-red-400 hover:text-red-300 font-semibold">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'bots' && (
             <table className="w-full text-left table-auto">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="p-4 font-bold">ID</th>
                  <th className="p-4 font-bold">Bot Name</th>
                  <th className="p-4 font-bold">Platform</th>
                  <th className="p-4 font-bold">Owner</th>
                  <th className="p-4 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bots.map(bot => (
                  <tr key={bot.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="p-4">{bot.id}</td>
                    <td className="p-4">{bot.botName}</td>
                    <td className="p-4">{bot.platform}</td>
                    <td className="p-4">{bot.owner.username}</td>
                    <td className="p-4">
                      <button onClick={() => handleDeleteBot(bot.id)} className="text-red-400 hover:text-red-300 font-semibold">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

