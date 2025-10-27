import React, { useEffect, useRef } from "react";

const AnimatedBackground = () => {
  const containerRef = useRef(null);

  // Parallax mouse motion effect
  useEffect(() => {
    const container = containerRef.current;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; // tilt intensity
      const y = (e.clientY / innerHeight - 0.5) * 20;

      container.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      id="background-animation"
      ref={containerRef}
      className="fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Animated color gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-700 via-blue-600 to-pink-500 opacity-70 animate-gradient" />

      {/* Layered glowing blobs for depth */}
      <div className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob" />
      <div className="absolute top-[50%] left-[60%] w-[500px] h-[500px] bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-2000" />
      <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-4000" />
    </div>
  );
};

export default AnimatedBackground;
