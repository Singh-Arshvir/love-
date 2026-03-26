import { useEffect, useRef, useState } from "react";
import "./App.css";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const audioRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 800);
  }, []);

  // 🎬 Enter Experience
  const handleEnter = () => {
    setFadeOut(true);

    setTimeout(() => {
      setEntered(true);

      // 🎵 Start music
      if (audioRef.current) {
        audioRef.current.play();
      }

      // 🎬 Start video
      if (videoRef.current) {
        videoRef.current.play();
      }
    }, 1000); // delay for smooth fade
  };

  // 🎬 Slideshow
  const slides = [
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf",
    "https://images.unsplash.com/photo-1519741497674-611481863552",
    "https://images.unsplash.com/photo-1507504031003-b417219a0fde",
    "https://images.unsplash.com/photo-1537633552985-df8429e8048b",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!entered) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [entered]);

  return (
    <div className="w-full text-white font-sans overflow-x-hidden">

      {/* 🎵 Audio */}
      <audio ref={audioRef} loop className="hidden">
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {/* 🚪 ENTRY SCREEN */}
      {!entered && (
        <div
          className={`fixed inset-0 flex items-center justify-center bg-black z-50 transition-all duration-1000 ${
            fadeOut ? "opacity-0 scale-110" : "opacity-100 scale-100"
          }`}
        >
          <button
            onClick={handleEnter}
            className="px-10 py-5 text-xl bg-pink-500 hover:bg-pink-600 rounded-full shadow-2xl transition-all duration-300 animate-pulse"
          >
            💖 Tap to Enter
          </button>
        </div>
      )}

      {/* ✈️ VIDEO SECTION */}
      <section className="relative h-screen w-full overflow-hidden">

        <video
          ref={videoRef}
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-110 animate-[zoomOut_10s_linear_infinite]"
        >
          <source src="/plane.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">

          <h1
            className={`text-5xl md:text-7xl font-extrabold mb-6 transition-all duration-1000 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Our Journey Begins ✈️❤️
          </h1>

          <p className="text-lg md:text-2xl max-w-2xl text-gray-200">
            From Philippines 🇵🇭 to India 🇮🇳 —  
            Distance means nothing when love is everything.
          </p>
        </div>
      </section>

      {/* 💖 SLIDESHOW SECTION */}
      <section className="relative h-screen w-full overflow-hidden">

        <div className="absolute inset-0">
          {slides.map((img, i) => (
            <img
              key={i}
              src={img}
              className={`absolute w-full h-full object-cover transition-opacity duration-[2000ms] ${
                i === index ? "opacity-100 scale-105" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        </div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
            Our Forever Begins ❤️
          </h1>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 max-w-xl shadow-2xl">
            <p className="text-lg leading-relaxed">
              In a world full of people, I found you…  
              And in you, I found my home. 💕  
              <br /><br />
              Next year isn’t just our wedding…  
              It’s the beginning of forever.
            </p>
          </div>

          <p className="mt-10 text-sm text-gray-300 opacity-80">
            Made with ❤️ just for you
          </p>
        </div>
      </section>

      {/* 🎬 Custom Animation */}
      <style>
        {`
          @keyframes zoomOut {
            0% { transform: scale(1.2); }
            100% { transform: scale(1); }
          }
        `}
      </style>

    </div>
  );
}