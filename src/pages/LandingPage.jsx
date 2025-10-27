import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  const features = [
    { title: "Secure Authentication", description: "Robust JWT-based security with role-based access control." },
    { title: "Dynamic Bot Creation", description: "Create and manage multiple chatbots for different needs." },
    { title: "Simple Configuration", description: "Easily teach your bots keywords and responses through an intuitive UI." },
    { title: "Real-time Testing", description: "A live chat interface to test your bot's behavior instantly." },
    { title: "Admin Oversight", description: "A powerful admin panel to manage all users and bots on the platform." },
    { title: "Scalable Backend", description: "Built with Spring Boot and JPA for high performance and scalability." }
  ];

  return (
    <div className="min-h-screen text-white overflow-x-hidden relative">
      {/* Transparent full-width header */}
      <header className="fixed top-0 left-0 w-full bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-md z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 sm:px-10 h-20">
          {/* Logo / Title */}
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
            ChatBot <span className="text-green-400">Platform</span>
          </h1>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-200 bg-white/10 hover:bg-white/20 transition-all"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 shadow-lg shadow-green-500/30 transition-transform transform hover:scale-105"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 sm:px-10 pt-40 pb-20 text-center animate-fade-in-up relative z-10">
        <h2 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
          Build Intelligent Conversations, <br />
          <span className="text-green-400">Effortlessly.</span>
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300">
          Our platform provides a complete, secure, and scalable solution for creating and managing AI-powered chatbots for any business need.
        </p>
        <div className="mt-10">
          <Link
            to="/register"
            className="px-8 py-4 rounded-lg font-bold text-white bg-green-600 hover:bg-green-700 transition-transform transform hover:scale-105 shadow-lg shadow-green-500/30"
          >
            Create Your First Bot for Free
          </Link>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-20 max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-black/30 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-lg hover:border-green-400/50 hover:-translate-y-2 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-2xl font-bold mb-3 text-green-400">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
