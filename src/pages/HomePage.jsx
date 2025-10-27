import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

const HomePage = () => {
  const [user, setUser] = useState(null);
  const [chatbots, setChatbots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [botName, setBotName] = useState("");
  const [platform, setPlatform] = useState("Website");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [sort, setSort] = useState("botName,asc");
  const [dataVersion, setDataVersion] = useState(0);

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        handleLogout();
        return;
      }
      try {
        setLoading(true);
        if (!user) {
          const userResponse = await api.get("/users/me");
          setUser(userResponse.data);
        }
        const [sortField, sortDir] = sort.split(",");
        const botsResponse = await api.get("/chatbots", {
          params: { page, size: 6, sort: `${sortField},${sortDir}` },
        });
        setChatbots(botsResponse.data.content);
        setTotalPages(botsResponse.data.totalPages);
      } catch (err) {
        console.error("Failed to fetch data:", err);
        handleLogout();
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [page, sort, dataVersion, user]);

  const handleCreateBot = async (e) => {
    e.preventDefault();
    if (!botName || !user) return;
    try {
      const newBot = { botName, platform, intent: "Default", response: "Hello!" };
      await api.post(`/chatbots/${user.id}`, newBot);
      setDataVersion((v) => v + 1);
      setPage(0);
      setBotName("");
    } catch (err) {
      console.error("Failed to create bot:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
    navigate("/");
  };

  return (
    <div className="min-h-screen text-white overflow-x-hidden relative">
      {/* Transparent Header */}
      <nav className="fixed top-0 left-0 w-full bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-md z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 sm:px-10 h-20">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
            ChatBot <span className="text-green-400">Platform</span>
          </h1>
          <div className="flex items-center gap-4">
            {user?.role === "ADMIN" && (
              <Link
                to="/admin"
                className="px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-green-600/70 hover:bg-green-700/90 transition-all"
              >
                Admin Panel
              </Link>
            )}
            <span className="text-gray-300 text-sm sm:text-base">
              Welcome, <strong>{user?.username}!</strong>
            </span>
            <button
              onClick={handleLogout}
              className="px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-red-600/70 hover:bg-red-700/90 transition-all"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 sm:px-10 pt-32 pb-12 relative z-10 animate-fade-in-up">
        {error && (
          <p className="text-red-300 bg-red-500/20 p-3 rounded-md text-center mb-6">
            {error}
          </p>
        )}

        {/* Create Bot Section */}
        <div className="bg-black/30 backdrop-blur-xl border border-white/10 p-6 rounded-xl shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Create a New Chatbot</h2>
          <form onSubmit={handleCreateBot}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Enter bot name..."
                value={botName}
                onChange={(e) => setBotName(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 text-white placeholder-gray-400 border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <div className="relative">
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 text-white border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400 appearance-none"
                >
                  <option className="text-black bg-gray-200">Website</option>
                  <option className="text-black bg-gray-200">Facebook</option>
                  <option className="text-black bg-gray-200">WhatsApp</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
              <button
                type="submit"
                className="px-6 py-3 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-green-500/30"
              >
                Create Bot
              </button>
            </div>
          </form>
        </div>

        {/* Chatbots Section */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-3xl font-bold text-white">Your Chatbots</h2>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm font-medium text-gray-300">
                Sort by:
              </label>
              <div className="relative">
                <select
                  id="sort"
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(0);
                  }}
                  className="px-3 py-1 bg-white/10 border border-white/20 rounded-md appearance-none pr-8"
                >
                  <option className="text-black bg-gray-200" value="botName,asc">
                    Name (A-Z)
                  </option>
                  <option className="text-black bg-gray-200" value="botName,desc">
                    Name (Z-A)
                  </option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Chatbot Cards */}
          {loading ? (
            <p className="text-center text-gray-300 py-10">Loading bots...</p>
          ) : chatbots.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {chatbots.map((bot) => (
                <Link to={`/bot/${bot.id}`} key={bot.id} className="block group">
                  <div className="bg-black/30 backdrop-blur-xl p-6 rounded-xl shadow-md hover:shadow-2xl border border-white/10 hover:border-green-400/50 hover:-translate-y-2 transition-all duration-300 h-full">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-300 transition-colors">
                      {bot.botName}
                    </h3>
                    <p className="text-gray-300">Platform: {bot.platform}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-black/30 backdrop-blur-xl border border-white/10 rounded-lg">
              <p className="text-gray-300">You haven't created any chatbots yet.</p>
              <p className="text-sm text-gray-400 mt-2">
                Use the form above to get started!
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-8 space-x-4">
              <button
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 0}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-md disabled:opacity-50 hover:bg-white/20 transition-colors"
              >
                Previous
              </button>
              <span className="text-gray-200 font-medium">
                Page {page + 1} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages - 1}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-md disabled:opacity-50 hover:bg-white/20 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HomePage;
