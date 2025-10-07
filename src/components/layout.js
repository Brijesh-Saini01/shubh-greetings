import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { FaBars, FaHome, FaCalendarAlt, FaInfoCircle, FaEnvelope, FaTimes, FaLock, FaGift} from "react-icons/fa";

export default function Layout() {
    const [open, setOpen] = useState(false); // mobile drawer state
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex bg-gray-100">
            {/* Sidebar: md+ static; mobile drawer with its own scroll */}
            <aside
                className={[
                    "w-64 bg-[#0A524C] text-white p-6 flex-shrink-0",
                    "h-screen overflow-y-auto",                 // independent scroll
                    "md:static md:block md:translate-x-0",      // md and up
                    "fixed left-0 top-0 z-40",                  // mobile drawer base
                    open ? "translate-x-0" : "-translate-x-full",
                    "transition-transform duration-300 ease-in-out"
                ].join(" ")}
                style={{ WebkitOverflowScrolling: "touch" }}
            >
                {/* Close button (mobile only) */}
                <button
                    className="md:hidden absolute right-3 top-3 p-2 rounded hover:bg-white/10"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                >
                    <FaTimes />
                </button>

                {/* Logo */}
                <div className="mb-6">
                    <img src="/logo.png" alt="Site Logo" className="w-32 mx-auto" />
                </div>

                {/* Title */}
                <div
                    className="text-4xl font-bold mb-8 sticky top-0 bg-[#0A524C] z-10 text-center py-2"
                    style={{
                        fontFamily: "'Great Vibes', cursive",
                        color: "white",
                        textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                    }}
                >
                    Shubh Greetings
                </div>


                <hr className="border-2 border-white/30 my-6" />

                {/* Navigation */}
                <nav className="flex flex-col space-y-2">
                    <Link
                        to="/"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded px-3 py-2 transition-all duration-300 ease-in-out hover:bg-white/10"
                    >
                        <FaHome className="text-lg" />
                        <span className="text-base">Home</span>
                    </Link>

                    <Link
                        to="/wishing"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded px-3 py-2 transition-all duration-300 ease-in-out hover:bg-white/10"
                    >
                        <FaGift className="text-lg " />  {/* Golden color for a festive look */}
                        <span className="text-base">Wishing</span>
                    </Link>

                    <Link
                        to="/events"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded px-3 py-2 transition-all duration-300 ease-in-out hover:bg-white/10"
                    >
                        <FaCalendarAlt className="text-lg" />
                        <span className="text-base">Events</span>
                    </Link>

                   

                    <Link
                        to="/about"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded px-3 py-2 transition-all duration-300 ease-in-out hover:bg-white/10"
                    >
                        <FaInfoCircle className="text-lg" />
                        <span className="text-base">About Us</span>
                    </Link>

                    <Link
                        to="/contact"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded px-3 py-2 transition-all duration-300 ease-in-out hover:bg-white/10"
                    >
                        <FaEnvelope className="text-lg" />
                        <span className="text-base">Contact Us</span>
                    </Link>

                    <Link
                        to="/privacy"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded px-3 py-2 transition-all duration-300 ease-in-out hover:bg-white/10"
                    >
                        <FaLock className="text-lg" />
                        <span className="text-base">Privacy & Security</span>
                    </Link>
                    <hr className="border-2 border-white/30 my-6" />

                    
                </nav>
            </aside>

            {/* Mobile top bar with three buttons; hidden on md+ */}
            <header className="md:hidden fixed top-0 left-0 right-0 z-30 bg-white shadow-sm">
                <div className="flex items-center justify-between px-3 py-2">
                    <div className="flex items-center gap-2">
                        {/* Toggle sidebar */}
                        <button
                            className="p-2 rounded bg-gray-100 hover:bg-gray-200 transition"
                            onClick={() => setOpen(v => !v)}
                            aria-label="Toggle menu"
                        >
                            <FaBars />
                        </button>

                        {/* Home */}
                        <button
                            className="p-2 rounded bg-gray-100 hover:bg-gray-200 transition"
                            onClick={() => navigate("/")}
                            aria-label="Go Home"
                        >
                            <FaHome />
                        </button>

                        {/* Contact (example quick action) */}
                        <button
                            className="p-2 rounded bg-gray-100 hover:bg-gray-200 transition"
                            onClick={() => navigate("/contact")}
                            aria-label="Go Contact"
                        >
                            <FaEnvelope />
                        </button>
                    </div>

                    <div
                        className="text-xl font-semibold text-center"
                        style={{
                            fontFamily: "'Great Vibes', cursive",
                            color: "#0C6E6D",
                            textShadow: "1px 1px 3px rgba(0,0,0,0.2)",
                        }}
                    >
                        Shubh Greetings
                    </div>
                </div>
            </header>

            {/* Right panel with independent scroll */}
            <main
                className="flex-1 flex flex-col bg-white h-screen overflow-y-auto"
                style={{ WebkitOverflowScrolling: "touch" }}
            >
                {/* Spacer for mobile top bar height */}
                <div className="md:hidden h-[48px]" />

                <div className=" flex-grow">
                    <Outlet />
                </div>

                <Footer />
            </main>

            {/* Backdrop to close drawer on mobile */}
            {open && (
                <button
                    className="md:hidden fixed inset-0 z-30 bg-black/40"
                    onClick={() => setOpen(false)}
                    aria-label="Close overlay"
                />
            )}
        </div>
    );
}
