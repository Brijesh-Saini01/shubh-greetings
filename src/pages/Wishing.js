import React, { useState, useEffect } from "react";

function Wishing() {
    const [name, setName] = useState("");
    const [festival, setFestival] = useState("");
    const [showBanner, setShowBanner] = useState(false);
    const [showAR, setShowAR] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() && festival.trim()) {
            setShowBanner(true);
        }
    };

    // Play sound effect when banner is shown
    useEffect(() => {
        if (showBanner) {
            const audio = new Audio('https://cdn.pixabay.com/audio/2022/01/18/audio_4a5a9c2d0c.mp3'); // Festive celebration cheers sound
            audio.play().catch(error => console.error('Audio playback failed:', error));
        }
    }, [showBanner]);

    // Confetti effect using canvas (already present, kept for continuity)
    useEffect(() => {
        if (showBanner) {
            const canvas = document.getElementById("confetti-canvas");
            const ctx = canvas.getContext("2d");
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const confetti = [];
            const colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96c93d", "#ffeb3b"];

            for (let i = 0; i < 100; i++) {
                confetti.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height - canvas.height,
                    r: Math.random() * 4 + 2,
                    d: Math.random() * 10 + 2,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    tilt: Math.random() * 10 - 10,
                    tiltAngle: Math.random() * Math.PI,
                });
            }

            let animationFrame;
            const drawConfetti = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                confetti.forEach((c) => {
                    c.y += c.d;
                    c.tiltAngle += 0.1;
                    c.tilt = Math.sin(c.tiltAngle) * 15;

                    if (c.y > canvas.height) c.y = -c.r;

                    ctx.beginPath();
                    ctx.lineWidth = c.r;
                    ctx.strokeStyle = c.color;
                    ctx.moveTo(c.x + c.tilt + c.r, c.y);
                    ctx.lineTo(c.x + c.tilt - c.r, c.y + c.r);
                    ctx.stroke();
                });
                animationFrame = requestAnimationFrame(drawConfetti);
            };

            drawConfetti();
            return () => cancelAnimationFrame(animationFrame);
        }
    }, [showBanner]);

    const shareMessage = encodeURIComponent(
        `Happy ${festival}, from ${name}! Wishing you and your loved ones joy, prosperity, and unforgettable moments filled with love and celebration. May this festive season bring endless happiness to all!`
    );
    const shareUrl = encodeURIComponent(window.location.href);

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center p-4 relative">
            {showBanner && (
                <canvas
                    id="confetti-canvas"
                    className="absolute top-0 left-0 w-full h-full pointer-events-none"
                ></canvas>
            )}
            <div className="max-w-3xl w-full mx-auto p-8 bg-white rounded-2xl shadow-2xl relative z-10">
                <h1
                    className="text-5xl md:text-6xl font-bold text-center py-4 my-4 animate-slide-in"
                    style={{
                        fontFamily: "'Great Vibes', cursive",
                        color: "#0C6E6D",
                        textShadow: "2px 2px 8px rgba(0,0,0,0.3)",
                        willChange: "transform, opacity",
                    }}
                >
                    Create Your Festive Wish
                </h1>

                {!showBanner && (
                    <div className="mb-8 space-y-6">
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-teal-500 transition-all bg-gray-50"
                        />
                        <input
                            type="text"
                            placeholder="Enter festival name (e.g., Diwali, Christmas)"
                            value={festival}
                            onChange={(e) => setFestival(e.target.value)}
                            className="w-full p-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-teal-500 transition-all bg-gray-50"
                        />
                        <button
                            onClick={handleSubmit}
                            className="w-full bg-teal-600 text-white p-4 rounded-xl hover:bg-teal-700 transition-transform transform hover:scale-105"
                        >
                            Generate Your Wishing Banner
                        </button>
                    </div>
                )}

                {showBanner && !showAR && (
                    <div className="banner p-8 rounded-2xl mt-6 text-center animate-slide-in relative overflow-hidden" style={{ willChange: "transform" }}>
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-teal-500 opacity-90 animate-gradient"></div>
                        <h2
                            className="text-4xl md:text-5xl font-bold text-white animate-sparkle relative z-10 hover:scale-110 transition-transform duration-300 ease-in-out"
                            style={{ fontFamily: "'Great Vibes', cursive", willChange: "transform, text-shadow" }}
                        >
                            Happy {festival}, from {name}!
                        </h2>
                        <p
                            className="text-white mt-4 text-lg md:text-xl relative z-10"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Wishing you and your loved ones a spectacular {festival} filled with joy, laughter, and cherished moments. May this festive season bring prosperity, peace, and endless happiness to all who celebrate! Let's light up the world with love and celebration!
                        </p>
                        <div className="mt-6 flex flex-wrap justify-center gap-4 relative z-10">
                            <a
                                href={`https://wa.me/?text=${shareMessage}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-transform transform hover:scale-105 duration-300 ease-in-out"
                            >
                                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                    {/* WhatsApp SVG */}
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.134.297-.347.446-.52.149-.174.297-.298.473-.297.178-.001.356.05.534.149.178.099.356.347.534.646.178.297.356.595.534.892.178.297.178.496.075.645-.099.149-.446.595-.693.892-.247.297-.495.744-.346.992.149.247.669.772 1.363 1.114.693.342 1.363.496 1.857.347.495-.149 1.537-.595 1.834-.893.297-.297.595-.297.892-.198.297.099.892.645 1.041.842.149.198.149.496 0 .645-.149.149-.644.347-.942.496z" />
                                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.137.561 4.248 1.626 6.124L0 24l5.938-1.563C7.752 23.438 9.811 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.137 0-4.248-.561-6.124-1.626L4 21.563l1.563-1.876C3.438 17.752 2 15.137 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
                                </svg>
                                WhatsApp
                            </a>
                            <a
                                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${shareMessage}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-transform transform hover:scale-105 duration-300 ease-in-out"
                            >
                                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                    {/* Facebook SVG */}
                                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                                </svg>
                                Facebook
                            </a>
                            <a
                                href={`https://www.instagram.com/?url=${shareUrl}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center bg-pink-500 text-white px-6 py-3 rounded-xl hover:bg-pink-600 transition-transform transform hover:scale-105 duration-300 ease-in-out"
                            >
                                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                    {/* Instagram SVG */}
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.326 3.608 1.301.975.975 1.24 2.242 1.301 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.326 2.633-1.301 3.608-.975.975-2.242 1.24-3.608 1.301-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.326-3.608-1.301-.975-.975-1.24-2.242-1.301-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.326-2.633 1.301-3.608.975-.975 2.242-1.24 3.608-1.301 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.426.065-2.867.363-3.944 1.44C1.972 2.589 1.674 4.03 1.609 5.456c-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.065 1.426.363 2.867 1.44 3.944 1.077 1.077 2.518 1.375 3.944 1.44 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.426-.065 2.867-.363 3.944-1.44 1.077-1.077 1.375-2.518 1.44-3.944.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.065-1.426-.363-2.867-1.44-3.944-1.077-1.077-2.518-1.375-3.944-1.44-1.28-.058-1.688-.072-4.947-.072zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
                                </svg>
                                Instagram
                            </a>
                        </div>
                        <button
                            onClick={() => setShowAR(true)}
                            className="mt-4 w-full bg-purple-600 text-white p-4 rounded-xl hover:bg-purple-700 transition-transform transform hover:scale-105 duration-300 ease-in-out"
                        >
                            Experience in AR
                        </button>
                    </div>
                )}

                {showAR && (
                    <div className="ar-container fixed top-0 left-0 w-full h-full z-20 bg-black">
                        <a-scene embedded arjs="sourceType: webcam; detectionMode: mono; matrixCodeType: 3x3;">
                            <a-marker preset="hiro">
                                <a-text
                                    value={`Happy ${festival}, ${name}! \nWishing you joy and prosperity!`}
                                    color="white"
                                    align="center"
                                    position="0 0.5 0"
                                    rotation="-90 0 0"
                                    scale="2 2 2"
                                ></a-text>
                            </a-marker>
                            <a-entity camera></a-entity>
                        </a-scene>
                        <button
                            onClick={() => setShowAR(false)}
                            className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg"
                        >
                            Exit AR
                        </button>
                    </div>
                )}
            </div>

            <style>
                {`
          @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Poppins:wght@400;600&display=swap');
          
          .animate-slide-in {
            animation: slideIn 1s ease-in-out forwards;
          }
          
          .animate-sparkle {
            animation: sparkle 2s infinite ease-in-out;
          }
          
          .animate-gradient {
            animation: gradientShift 8s ease-in-out infinite;
          }
          
          @keyframes slideIn {
            from {
              transform: translateY(-50px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          
          @keyframes sparkle {
            0% { text-shadow: 0 0 5px rgba(255, 215, 0, 0.5), 0 0 10px rgba(255, 255, 255, 0.3); }
            50% { text-shadow: 0 0 20px rgba(255, 215, 0, 1), 0 0 30px rgba(255, 255, 255, 0.8); }
            100% { text-shadow: 0 0 5px rgba(255, 215, 0, 0.5), 0 0 10px rgba(255, 255, 255, 0.3); }
          }
          
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          .banner {
            background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96c93d);
            background-size: 400%;
            position: relative;
            overflow: hidden;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          }
          
          .banner::before {
            content: '✨';
            position: absolute;
            top: 10%;
            left: 10%;
            font-size: 2rem;
            animation: float 3s ease-in-out infinite;
            opacity: 0.6;
          }
          
          .banner::after {
            content: '✨';
            position: absolute;
            bottom: 10%;
            right: 10%;
            font-size: 2rem;
            animation: float 3s ease-in-out infinite reverse;
            opacity: 0.6;
          }
          
          @keyframes float {
            0% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0); }
          }

          .ar-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 50;
          }
        `}
            </style>
        </div>
    );
}

export default Wishing;