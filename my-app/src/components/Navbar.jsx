
import { useState, useEffect } from "react";

export default function Navbar() {
  const fullText = " BLOGS";
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasToken, setHasToken] = useState(false);

  // Typing animation
  useEffect(() => {
    let index = displayText.length;
    const speed = 220;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(fullText.slice(0, index + 1));
        if (index + 1 === fullText.length) setIsDeleting(true);
      } else {
        setDisplayText(fullText.slice(0, index - 1));
        if (index - 1 === 0) setIsDeleting(false);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

  // Check token on load
  useEffect(() => {
    const token = localStorage.getItem("token");
    setHasToken(!!token);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row justify-between items-center bg-transparent backdrop-blur-md z-50">
      
      {/* Left side */}
      <div className="text-white text-xl sm:text-2xl font-bold text-center tracking-widest mb-2 sm:mb-0">
        MY{displayText}
        <span className="animate-blink">|</span>
      </div>

      {/* Right side buttons */}
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
        <button
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
          onClick={() => (window.location.href = "/login")}
        >
          Login
        </button>

        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          onClick={() => (window.location.href = "/")}
        >
          Signup
        </button>

        {hasToken && (
          <button
            className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
            onClick={() => (window.location.href = "/home")}
          >
            Back to Home
          </button>
        )}
      </div>
    </nav>
  );
}
