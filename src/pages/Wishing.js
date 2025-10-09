import React, { useState, useEffect } from "react";
// import Sanscript from "@sanskrit-coders/sanscript"; // Sanscript is unused, removed for cleanliness
import { motion, AnimatePresence } from "framer-motion";

// Error Boundary Component
class ErrorBoundary extends React.Component {
    state = { hasError: false, error: null };

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="text-center p-8 text-red-600">
                    <h2>Something went wrong!</h2>
                    <p>{this.state.error?.message || "Unknown error occurred."}</p>
                    <button
                        className="mt-4 bg-teal-600 text-white p-2 rounded"
                        onClick={() => window.location.reload()}
                    >
                        Reload Page
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

function Wishing() {
    const [name, setName] = useState("");
    const [festival, setFestival] = useState("");
    const [language, setLanguage] = useState("");
    const [showBanner, setShowBanner] = useState(false);
    const [curtainOpen, setCurtainOpen] = useState(false);

    // festival keys
    const festivals = [
        "DiwaliInAdvance",
        "Dhanteras",
        "Diwali",
        "Gowardhan Puja",
        "BhaiDooj",
        "Choti Diwali",
        "Ganesh Chaturthi",
        "Holi",
        "Christmas",
        "Janmashtami",
        "Pongal",
        "Onam",
        "Baisakhi",
        "Lohri",
        "Makar Sankranti",
        "Durga Puja",
        "Guru Nanak Jayanti",
    ];

    const festivalLabels = {
        DiwaliInAdvance: { en: "Diwali (In Advance)", hi: "दिवाली (पहले से)" },
        Dhanteras: { en: "Dhanteras", hi: "धनतेरस" },
        Diwali: { en: "Diwali", hi: "दिवाली" },
        "Gowardhan Puja": { en: "Gowardhan Puja", hi: "गोवर्धन पूजा" },
        BhaiDooj: { en: "Bhai Dooj", hi: "भाई दूज" },
        "Choti Diwali": { en: "Choti Diwali", hi: "छोटी दिवाली" },
        "Ganesh Chaturthi": { en: "Ganesh Chaturthi", hi: "गणेश चतुर्थी" },
        Holi: { en: "Holi", hi: "होली" },
        Christmas: { en: "Christmas", hi: "क्रिसमस" },
        Janmashtami: { en: "Janmashtami", hi: "जन्माष्टमी" },
        Pongal: { en: "Pongal", hi: "पोंगल" },
        Onam: { en: "Onam", hi: "ओणम" },
        Baisakhi: { en: "Baisakhi", hi: "बैसाखी" },
        Lohri: { en: "Lohri", hi: "लोहड़ी" },
        "Makar Sankranti": { en: "Makar Sankranti", hi: "मकर संक्रांति" },
        "Durga Puja": { en: "Durga Puja", hi: "दुर्गा पूजा" },
        "Guru Nanak Jayanti": { en: "Guru Nanak Jayanti", hi: "गुरु नानक जयंती" },
    };

    // Festival-specific curtain styles with fallback patterns
    const festivalCurtainStyles = {
        DiwaliInAdvance: {
            background: "linear-gradient(to bottom, #FFD700, #FF4500, #8B0000)",
            pattern: "",
            tieColor: "#FFD700",
        },
        Dhanteras: {
            background: "linear-gradient(to bottom, #FFD700, #FFA500, #FF8C00)",
            pattern: "",
            tieColor: "#FFD700",
        },
        Diwali: {
            background: "linear-gradient(to bottom, #FF4500, #FFD700, #FFA500)",
            pattern: "",
            tieColor: "#FFD700",
        },
        "Gowardhan Puja": {
            background: "linear-gradient(to bottom, #228B22, #32CD32, #90EE90)",
            pattern: "",
            tieColor: "#FFD700",
        },
        BhaiDooj: {
            background: "linear-gradient(to bottom, #FF69B4, #FFB6C1, #FFC0CB)",
            pattern: "",
            tieColor: "#FF69B4",
        },
        "Choti Diwali": {
            background: "linear-gradient(to bottom, #FF8C00, #FFD700, #FFFFE0)",
            pattern: "",
            tieColor: "#FF8C00",
        },
        "Ganesh Chaturthi": {
            background: "linear-gradient(to bottom, #FF6347, #FFB347, #FFED4E)",
            pattern: "",
            tieColor: "#FF6347",
        },
        Holi: {
            background: "linear-gradient(to bottom, #FF00FF, #00FF00, #0000FF, #FFFF00)",
            pattern: "",
            tieColor: "#FF00FF",
        },
        Christmas: {
            background: "linear-gradient(to bottom, #DC143C, #228B22, #FFFFFF)",
            pattern: "",
            tieColor: "#DC143C",
        },
        Janmashtami: {
            background: "linear-gradient(to bottom, #1E90FF, #00BFFF, #87CEEB)",
            pattern: "",
            tieColor: "#1E90FF",
        },
        Pongal: {
            background: "linear-gradient(to bottom, #FFA500, #228B22, #90EE90)",
            pattern: "",
            tieColor: "#FFA500",
        },
        Onam: {
            background: "linear-gradient(to bottom, #32CD32, #FFD700, #FF69B4)",
            pattern: "",
            tieColor: "#32CD32",
        },
        Baisakhi: {
            background: "linear-gradient(to bottom, #FF4500, #FFD700, #FFA500)",
            pattern: "",
            tieColor: "#FF4500",
        },
        Lohri: {
            background: "linear-gradient(to bottom, #FF4500, #8B0000, #DC143C)",
            pattern: "",
            tieColor: "#FF4500",
        },
        "Makar Sankranti": {
            background: "linear-gradient(to bottom, #87CEEB, #FFD700, #FFA500)",
            pattern: "",
            tieColor: "#FFD700",
        },
        "Durga Puja": {
            background: "linear-gradient(to bottom, #FF4500, #C71585, #FF1493)",
            pattern: "",
            tieColor: "#FF4500",
        },
        "Guru Nanak Jayanti": {
            background: "linear-gradient(to bottom, #4682B4, #B0C4DE, #F5F5DC)",
            pattern: "",
            tieColor: "#4682B4",
        },
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() && festival.trim() && language.trim()) {
            setShowBanner(true);
            setTimeout(() => setCurtainOpen(true), 200);
        } else {
            // FIX: Corrected alert logic to check for missing field first, then use language state for localization.
            let alertMessage = "";
            if (!language.trim()) {
                alertMessage = "Please select a language."
            } else if (!festival.trim()) {
                alertMessage = language === "Hindi" ? "कृपया त्योहार चुनें।" : "Please select a festival.";
            } else if (!name.trim()) {
                alertMessage = language === "Hindi" ? "कृपया अपना नाम दर्ज करें।" : "Please enter your name.";
            }
            alert(alertMessage);
        }
    };

    useEffect(() => {
        if (showBanner) {
            const audio = new Audio("https://cdn.pixabay.com/audio/2022/01/18/audio_4a5a9c2d0c.mp3");
            audio.play().catch((err) => console.error("Audio play failed:", err));
        }
    }, [showBanner]);

    useEffect(() => {
        if (showBanner) {
            const canvas = document.getElementById("confetti-canvas");
            if (!canvas) return;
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

    const getFestivalLabel = (key, lang) => {
        const entry = festivalLabels[key] || { en: key, hi: key };
        // lang is "English" or "Hindi"
        return lang === "Hindi" ? entry.hi : entry.en;
    };

    // localized placeholders
    const festivalPlaceholder = language === "Hindi" ? "एक त्योहार चुनें" : "Select a festival";
    const languagePlaceholder = language === "Hindi" ? "भाषा चुनें" : "Select language";
    const namePlaceholder = language === "Hindi" ? "अपना नाम दर्ज करें" : "Enter your name";

    // localized share message with link
    const shareMessage = () => {
        const festLabel = getFestivalLabel(festival, language);
        const shareUrl = window.location.href;
        return encodeURIComponent(
            language === "Hindi"
                ? `शुभ ${festLabel}! ${name} की तरफ़ से शुभकामनाएँ। अपनी शुभकामनाएँ बनाएँ: ${shareUrl}`
                : `Happy ${festLabel}, from ${name}! Create your own wish: ${shareUrl}`
        );
    };

    const shareUrl = encodeURIComponent(window.location.href);

    // Get festival-specific curtain style
    const curtainStyle = festivalCurtainStyles[festival] || {
        background: "linear-gradient(to bottom, #FFD700, #FF4500, #8B0000)",
        pattern: "",
        tieColor: "#FFD700",
    };

    // Framer Motion variants for curtains
    const curtainVariants = {
        closed: { x: "0%", scaleY: 1, rotateY: 0 },
        open: {
            x: ["0%", "-100%"],
            scaleY: 0.95,
            rotateY: 5,
            transition: {
                x: { duration: 3.5, ease: [0.22, 0.61, 0.36, 1] },
                scaleY: { duration: 3.5, ease: [0.22, 0.61, 0.36, 1] },
                rotateY: { duration: 3.5, ease: [0.22, 0.61, 0.36, 1] },
            },
        },
    };

    const rightCurtainVariants = {
        closed: { x: "0%", scaleY: 1, rotateY: 0 },
        open: {
            x: ["0%", "100%"],
            scaleY: 0.95,
            rotateY: -5,
            transition: {
                x: { duration: 3.5, ease: [0.22, 0.61, 0.36, 1] },
                scaleY: { duration: 3.5, ease: [0.22, 0.61, 0.36, 1] },
                rotateY: { duration: 3.5, ease: [0.22, 0.61, 0.36, 1] },
            },
        },
    };

    const tieVariants = {
        closed: { opacity: 0, x: 8 },
        open: {
            opacity: 1,
            x: 0,
            transition: { duration: 3.5, ease: [0.22, 0.61, 0.36, 1], delay: 1.5 },
        },
    };

    const bannerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1, ease: "easeOut", delay: 2.5 },
        },
    };

    return (
        <ErrorBoundary>
            <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center p-4 relative">
                <AnimatePresence>
                    {showBanner && (
                        <>
                            <canvas
                                id="confetti-canvas"
                                className="absolute top-0 left-0 w-full h-full pointer-events-none"
                            ></canvas>
                            {/* Left Curtain */}
                            <motion.div
                                className="absolute top-0 left-0 w-1/2 h-full z-20 sm:w-[45%] md:w-[40%] lg:w-[35%]"
                                variants={curtainVariants}
                                initial="closed"
                                animate={curtainOpen ? "open" : "closed"}
                                style={{
                                    background: curtainStyle.background,
                                    backgroundImage: curtainStyle.pattern ? `url('${curtainStyle.pattern}')` : "none",
                                    opacity: 1,
                                    boxShadow: "10px 0 30px rgba(0,0,0,0.5)",
                                    clipPath: "polygon(0 0, 100% 0, 95% 100%, 0 100%)",
                                }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 animate-sway"></div>
                                <motion.div
                                    className="absolute right-0 top-1/4 -translate-y-1/2 w-10 h-32 sm:w-8 sm:h-28 md:w-10 md:h-32 lg:w-12 lg:h-36 rounded-l-full shadow-2xl"
                                    style={{ backgroundColor: curtainStyle.tieColor }}
                                    variants={tieVariants}
                                    initial="closed"
                                    animate={curtainOpen ? "open" : "closed"}
                                ></motion.div>
                                <motion.div
                                    className="absolute right-0 bottom-1/4 -translate-y-1/2 w-10 h-32 sm:w-8 sm:h-28 md:w-10 md:h-32 lg:w-12 lg:h-36 rounded-l-full shadow-2xl"
                                    style={{ backgroundColor: curtainStyle.tieColor }}
                                    variants={tieVariants}
                                    initial="closed"
                                    animate={curtainOpen ? "open" : "closed"}
                                ></motion.div>
                            </motion.div>
                            {/* Right Curtain */}
                            <motion.div
                                className="absolute top-0 right-0 w-1/2 h-full z-20 sm:w-[45%] md:w-[40%] lg:w-[35%]"
                                variants={rightCurtainVariants}
                                initial="closed"
                                animate={curtainOpen ? "open" : "closed"}
                                style={{
                                    background: curtainStyle.background,
                                    backgroundImage: curtainStyle.pattern ? `url('${curtainStyle.pattern}')` : "none",
                                    opacity: 1,
                                    boxShadow: "-10px 0 30px rgba(0,0,0,0.5)",
                                    clipPath: "polygon(5% 0, 100% 0, 100% 100%, 0 100%)",
                                }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/20 animate-sway"></div>
                                <motion.div
                                    className="absolute left-0 top-1/4 -translate-y-1/2 w-10 h-32 sm:w-8 sm:h-28 md:w-10 md:h-32 lg:w-12 lg:h-36 rounded-r-full shadow-2xl"
                                    style={{ backgroundColor: curtainStyle.tieColor }}
                                    variants={tieVariants}
                                    initial="closed"
                                    animate={curtainOpen ? "open" : "closed"}
                                ></motion.div>
                                <motion.div
                                    className="absolute left-0 bottom-1/4 -translate-y-1/2 w-10 h-32 sm:w-8 sm:h-28 md:w-10 md:h-32 lg:w-12 lg:h-36 rounded-r-full shadow-2xl"
                                    style={{ backgroundColor: curtainStyle.tieColor }}
                                    variants={tieVariants}
                                    initial="closed"
                                    animate={curtainOpen ? "open" : "closed"}
                                ></motion.div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>

                <div className="max-w-3xl w-full mx-auto p-8 bg-white rounded-2xl shadow-2xl relative z-10">
                    <h1
                        className="text-5xl md:text-6xl font-bold text-center py-4 my-4 animate-slide-in"
                        style={{
                            fontFamily: "'Great Vibes', cursive",
                            color: "#0C6E6D",
                            textShadow: "2px 2px 8px rgba(0,0,0,0.3)",
                        }}
                    >
                        {language === "Hindi" ? "अपनी त्योहारी शुभकामना बनाएँ" : "Create Your Festive Wish"}
                    </h1>

                    {!showBanner && (
                        <form onSubmit={handleSubmit} className="mb-8 space-y-6">
                            <input
                                type="text"
                                placeholder={namePlaceholder}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full p-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-teal-500 transition-all bg-gray-50"
                            />
                            <select
                                value={festival}
                                onChange={(e) => setFestival(e.target.value)}
                                className="w-full p-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-teal-500 transition-all bg-gray-50"
                            >
                                <option value="">{festivalPlaceholder}</option>
                                {festivals.map((f) => (
                                    <option key={f} value={f}>
                                        {getFestivalLabel(f, language)}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                                className="w-full p-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-teal-500 transition-all bg-gray-50"
                            >
                                <option value="">{languagePlaceholder}</option>
                                <option value="Hindi">Hindi / हिन्दी</option>
                                <option value="English">English</option>
                            </select>
                            <button
                                type="submit"
                                className="w-full bg-teal-600 text-white p-4 rounded-xl hover:bg-teal-700 transition-transform transform hover:scale-105"
                            >
                                {language === "Hindi" ? "अपनी शुभकामना बनायें" : "Generate Your Wishing Banner"}
                            </button>
                        </form>
                    )}

                    <AnimatePresence>
                        {showBanner && (
                            <motion.div
                                className="banner p-8 rounded-2xl mt-6 text-center relative overflow-hidden"
                                variants={bannerVariants}
                                initial="hidden"
                                animate="visible"
                                exit="hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-teal-500 opacity-90 animate-gradient"></div>
                                <div className="relative z-10">
                                    <h2
                                        className="text-4xl md:text-6xl font-bold animate-pulse mb-6 hover:scale-110 transition-transform duration-300 ease-in-out drop-shadow-2xl"
                                        style={{
                                            fontFamily: "'Great Vibes', cursive",
                                            background: "linear-gradient(45deg, #FFD700, #FFFFFF, #FFD700)",
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                            textShadow: "0 0 20px rgba(255,215,0,0.8)",
                                        }}
                                    >
                                        {language === "Hindi"
                                            ? `✨ शुभ ${getFestivalLabel(festival, "Hindi")} ✨`
                                            : `✨ Happy ${getFestivalLabel(festival, "English")} ✨`}
                                    </h2>
                                    <p
                                        className="text-white mt-4 text-lg md:text-xl mb-6 leading-relaxed drop-shadow-lg"
                                        style={{
                                            fontFamily: "'Poppins', sans-serif",
                                            lineHeight: "1.6",
                                            background: "rgba(255,255,255,0.1)",
                                            padding: "1rem",
                                            borderRadius: "15px",
                                        }}
                                    >
                                        {language === "Hindi" ? (
                                            <>
                                                आप और आपके प्रियजनों को यह {getFestivalLabel(festival, "Hindi")} दिल से
                                                मुबारक हो।
                                                <br />
                                                इस त्योहार पर खुशियाँ, समृद्धि और अनगिनत प्यारे पलों की कामना।
                                                <br />
                                                <span className="text-2xl font-semibold mt-4 block animate-bounce">
                                                    🎉 {name} की तरफ़ से! 🎉
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                Wishing you and your loved ones a spectacular{" "}
                                                {getFestivalLabel(festival, "English")} filled with joy, laughter, and
                                                cherished moments.
                                                <br />
                                                May this festive season bring prosperity, peace, and endless happiness to all
                                                who celebrate!
                                                <br />
                                                <span className="text-2xl font-semibold mt-4 block animate-bounce">
                                                    🎉 From {name}! 🎉
                                                </span>
                                            </>
                                        )}
                                    </p>
                                </div>
                                <div className="mt-6 flex flex-wrap justify-center gap-4 relative z-10">
                                    <a
                                        href={`https://wa.me/?text=${shareMessage()}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg"
                                    >
                                        📱 WhatsApp
                                    </a>
                                    <a
                                        href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${shareMessage()}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg"
                                    >
                                        📘 Facebook
                                    </a>
                                    <a
                                        href={`https://www.instagram.com/?url=${shareUrl}&caption=${shareMessage()}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center bg-pink-500 text-white px-6 py-3 rounded-xl hover:bg-pink-600 transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg"
                                    >
                                        📷 Instagram
                                    </a>
                                </div>
                                <button
                                    onClick={() => {
                                        setShowBanner(false);
                                        setCurtainOpen(false);
                                        setName("");
                                        setFestival("");
                                        setLanguage("");
                                    }}
                                    className="mt-6 w-full bg-white text-teal-700 p-4 rounded-xl hover:bg-gray-100 transition-transform transform hover:scale-105 duration-300 ease-in-out relative z-10 shadow-lg font-semibold"
                                >
                                    {language === "Hindi" ? "फिर से बनाएँ" : "Create Another"}
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Poppins:wght@400;600;700&display=swap');
          .animate-slide-in { animation: slideIn 1s ease-in-out forwards; }
          .animate-pulse { animation: pulse 2s infinite; }
          .animate-bounce { animation: bounce 2s infinite; }
          .animate-gradient { animation: gradientShift 8s ease-in-out infinite; }
          .animate-sway { animation: sway 5s ease-in-out infinite; }
          @keyframes slideIn { from { transform: translateY(-50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
          @keyframes pulse { 0%, 100% { text-shadow: 0 0 5px rgba(255,215,0,0.5),0 0 10px rgba(255,255,255,0.3); } 50% { text-shadow: 0 0 20px rgba(255,215,0,1),0 0 30px rgba(255,255,255,0.8); } }
          @keyframes bounce { 0%, 20%, 53%, 80%, 100% { transform: translate3d(0,0,0); } 40%, 43% { transform: translate3d(0, -10px, 0); } 70% { transform: translate3d(0, -5px, 0); } 90% { transform: translate3d(0, -2px, 0); } }
          @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
          @keyframes sway { 0% { transform: skewX(0deg); } 50% { transform: skewX(1.5deg); } 100% { transform: skewX(0deg); } }
          .banner { background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96c93d); background-size: 400%; position: relative; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,0.2); }
          .banner::before { content: '✨'; position: absolute; top: 10%; left: 10%; font-size: 2rem; animation: float 3s ease-in-out infinite; opacity: 0.6; }
          .banner::after { content: '✨'; position: absolute; bottom: 10%; right: 10%; font-size: 2rem; animation: float 3s ease-in-out infinite reverse; opacity: 0.6; }
          @keyframes float { 0% { transform: translateY(0); } 50% { transform: translateY(-10px); } 100% { transform: translateY(0); } }
          @media (max-width: 640px) {
            .banner { padding: 1rem; }
            .banner h2 { font-size: 2rem; }
            .banner p { font-size: 1rem; }
          }
          @media (min-width: 641px) and (max-width: 768px) {
            .banner { padding: 1.5rem; }
            .banner h2 { font-size: 3rem; }
            .banner p { font-size: 1.125rem; }
          }
          /* Fallback for backdrop-filter */
          .banner p { background: rgba(255,255,255,0.1); }
          @supports (backdrop-filter: blur(10px)) {
            .banner p { backdrop-filter: blur(10px); }
          }
        `}</style>
                </div>
            </div>
        </ErrorBoundary>
    );
}

export default Wishing;