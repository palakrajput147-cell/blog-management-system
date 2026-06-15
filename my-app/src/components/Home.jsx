
import React, { useState, useEffect } from "react";

const Home = () => {
  const fullText = "Welcome to My Blog World";
  const colors = ["#FF4C4C", "#FFD700", "#00FFFF", "#FF69B4", "#4C4CFF"];
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);

  useEffect(() => {
    let typingSpeed = 150;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
        if (displayedText.length + 1 === fullText.length) {
          setTimeout(() => setIsDeleting(true), 1000); // pause before deleting
        }
      } else {
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setColorIndex((prev) => (prev + 1) % colors.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting]);

  return (
    <div className="h-screen w-full bg-gradient-to-br from-purple-700 via-indigo-600 to-blue-500 flex flex-col justify-center items-center text-white text-center px-4 relative overflow-hidden">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.15),_transparent_70%)]"></div>

      {/* Animated title */}
      <h1
        className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 transition-all duration-500 drop-shadow-lg"
        style={{ color: colors[colorIndex] }}
      >
        {displayedText}
        <span className="animate-pulse">|</span>
      </h1>

      {/* Subtitle */}
      <p className="text-lg sm:text-xl md:text-2xl mb-10 text-gray-100 max-w-2xl leading-relaxed drop-shadow-md">
        Dive into the world of creativity, thoughts, and knowledge.  
        Create, edit, and explore amazing blogs shared by people like you.
      </p>

      {/* Glowing button */}
      <button
        onClick={() => (window.location.href = "/blogs")}
        className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition-transform relative overflow-hidden"
      >
        <span className="relative z-10">Get Started</span>
        <span className="absolute inset-0 bg-white/20 blur-md opacity-0 hover:opacity-100 transition-opacity"></span>
      </button>

      {/* Decorative circles (background effect) */}
      <div className="absolute w-64 h-64 bg-pink-400/30 rounded-full blur-3xl top-10 left-[-50px] animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-blue-400/30 rounded-full blur-3xl bottom-10 right-[-60px] animate-pulse"></div>
    </div>
  );
};

export default Home;
