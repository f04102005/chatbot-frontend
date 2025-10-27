import React, { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

const BotDetailPage = () => {
  const { id: botId } = useParams();
  const [bot, setBot] = useState(null);
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const chatEndRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    botName: "",
    intent: "",
    response: "",
    platform: "",
  });

  useEffect(() => {
    const initializeChat = async () => {
      try {
        const botResponse = await api.get(`/chatbots/${botId}`);
        setBot(botResponse.data);
        setFormData({
          botName: botResponse.data.botName,
          platform: botResponse.data.platform,
          intent: botResponse.data.intent,
          response: botResponse.data.response,
        });
        const convoResponse = await api.post(`/conversations/start/${botId}`);
        setConversation(convoResponse.data);
      } catch (err) {
        console.error("Failed to initialize chat:", err);
        setError("Could not load bot details or start a conversation.");
      } finally {
        setLoading(false);
      }
    };
    initializeChat();
  }, [botId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const response = await api.put(`/chatbots/${botId}`, formData);
      setBot(response.data);
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to save bot details:", err);
      setError("Failed to save changes. Please try again.");
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!userInput.trim() || !conversation) return;

    const userMessage = { content: userInput, senderType: "USER" };
    setMessages((prev) => [...prev, userMessage]);
    setUserInput("");

    try {
      const response = await api.post(`/chat/${conversation.id}`, {
        message: userInput,
      });
      setMessages((prev) => [...prev, response.data]);
    } catch (err) {
      console.error("Failed to send message:", err);
      const errorMessage = {
        content: "Sorry, I couldn't get a response.",
        senderType: "SYSTEM",
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-white text-xl">
        Loading Chat...
      </div>
    );

  if (error)
    return (
      <div className="text-red-300 text-center mt-10 text-lg">{error}</div>
    );

  return (
    <div className="min-h-screen text-white overflow-x-hidden relative">
      {/* Header */}
      <nav className="fixed top-0 left-0 w-full bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-md flex justify-between items-center px-6 sm:px-10 h-20 z-50">
        <Link
          to="/home"
          className="text-green-300 hover:text-green-200 transition-colors text-sm font-semibold"
        >
          ← Dashboard
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
          {bot?.botName}
        </h1>
        <div className="w-24" /> {/* Spacer for layout balance */}
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 sm:px-10 pt-28 pb-10 grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in-up relative z-10">
        {/* Left: Bot Configuration */}
        <section className="bg-black/30 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-lg h-fit">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Bot Configuration</h2>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all"
              >
                Edit
              </button>
            )}
          </div>

          {isEditing ? (
            <div>
              <div className="mb-4">
                <label className="block text-gray-300 font-semibold mb-2">
                  Bot Name
                </label>
                <input
                  type="text"
                  name="botName"
                  value={formData.botName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md focus:ring-2 focus:ring-green-400 outline-none"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-300 font-semibold mb-2">
                  Intent (Keyword)
                </label>
                <input
                  type="text"
                  name="intent"
                  value={formData.intent}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md focus:ring-2 focus:ring-green-400 outline-none"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-300 font-semibold mb-2">
                  Response
                </label>
                <textarea
                  name="response"
                  value={formData.response}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md focus:ring-2 focus:ring-green-400 outline-none"
                />
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleSave}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transform hover:scale-105 transition-transform"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-4 py-2 bg-gray-600/70 text-white rounded-lg hover:bg-gray-700/90"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-gray-200">
              <p>
                <strong>Platform:</strong> {bot?.platform}
              </p>
              <p>
                <strong>Intent (Keyword):</strong>{" "}
                <span className="font-mono bg-black/40 px-2 py-1 rounded">
                  {bot?.intent}
                </span>
              </p>
              <p>
                <strong>Response:</strong>{" "}
                <span className="italic">"{bot?.response}"</span>
              </p>
            </div>
          )}
        </section>

        {/* Right: Chat Test Area -- THIS SECTION IS MODIFIED */}
        <section className="bg-black/30 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-lg flex flex-col h-[75vh]">
          <h2 className="text-2xl font-bold mb-4">Test Your Bot</h2>

          <div className="bg-white/5 rounded-xl flex-1 overflow-y-auto p-4 flex flex-col border border-white/10">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.senderType === "USER"
                    ? "justify-end"
                    : "justify-start"
                } mb-3`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xl shadow-md ${
                    msg.senderType === "USER"
                      ? "bg-green-600 text-white"
                      : "bg-gray-600 text-white"
                  }`}
                >
                  <p>{msg.content}</p>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="mt-4">
            <div className="flex">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-l-lg focus:ring-2 focus:ring-green-400 outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-green-600 text-white rounded-r-lg hover:bg-green-700 transform hover:scale-105 transition-transform"
              >
                Send
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
};

export default BotDetailPage;