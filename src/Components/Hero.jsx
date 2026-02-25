import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const texts = [
    "JEE లేదా NEET? UPSC లేదా SSC?",
    "JEE या NEET? UPSC या SSC?",
    "JEE or NEET? UPSC or SSC?"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === texts.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center text-white overflow-hidden bg-[url('/education-bg.jpg.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/70 to-purple-600"></div>
      <div className="relative z-10 max-w-4xl text-center px-6">

        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 transition-all duration-700">
          {texts[currentIndex]}
        </h1>

        <p className="text-lg md:text-xl mb-8 opacity-95">
          Find your perfect career path with Artha’s scientifically
          designed Career Readiness Test.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">

          <button
            onClick={() => navigate("/login")}
            className="bg-orange-500 hover:bg-orange-400 px-6 py-3 rounded-xl font-semibold shadow-lg cursor-pointer"
          >
            🎓 Career Readiness Test
          </button>

          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 hover:bg-blue-400 px-6 py-3 rounded-xl font-semibold shadow-lg cursor-pointer"
          >
            📝 Mock Test Practice
          </button>

          <button
            onClick={() => navigate("/login")}
            className="bg-green-500 hover:bg-green-400 px-6 py-3 rounded-xl font-semibold shadow-lg cursor-pointer"
          >
            📞 Career Guidance Call
          </button>

          <button
            onClick={() => navigate("/login")}
            className="bg-purple-500 hover:bg-purple-400 px-6 py-3 rounded-xl font-semibold shadow-lg cursor-pointer"
          >
            💬 Wellness Support
          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;
