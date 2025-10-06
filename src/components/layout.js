import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = drawerOpen ? "hidden" : "";
        const onKey = (e) => {
            if (e.key === "Escape") setDrawerOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [drawerOpen]);

    const handleLinkClick = () => setDrawerOpen(false);

    return (
        <div className="min-h-screen flex flex-col bg-[#395757]">
            {/* Topbar for mobile */}
            <div className="md:hidden flex items-center justify-between px-4 py-2"
                style={{ background: "#5F9EA0", color: "white" }}>
                <div className="text-lg font-semibold">Shubh Greetings</div>
                <button
                    aria-label="Open menu"
                    onClick={() => setDrawerOpen(true)}
                    className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-white/60"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            <div className="flex flex-1 w-full max-w-[1700px] mx-auto">
                {/* Desktop sidebar */}
                <div className="hidden md:block bg-[#6ca09e]">
                    <Navbar />
                </div>

                {/* Mobile overlay */}
                {drawerOpen && (
                    <div className="fixed inset-0 z-40 md:hidden"
                        onClick={() => setDrawerOpen(false)} aria-hidden="true">
                        <div className="absolute inset-0 bg-black/40" />
                    </div>
                )}

                {/* Mobile slide-in menu */}
                <div className={`fixed top-0 left-0 z-50 h-full w-64 transform md:hidden transition-transform duration-200 ease-in-out ${drawerOpen ? "translate-x-0" : "-translate-x-full"}`}
                    role="dialog" aria-modal={drawerOpen}>
                    <div className="h-full" style={{ background: "#5F9EA0" }}>
                        <div className="p-4 text-white flex items-center justify-between">
                            <div className="text-lg font-semibold">Shubh Greetings</div>
                            <button aria-label="Close menu"
                                onClick={() => setDrawerOpen(false)} className="p-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <Navbar onLinkClick={handleLinkClick} />
                    </div>
                </div>

                {/* Main content area */}
                <main className="flex-1 bg-white p-0 md:p-8 md:ml-[220px] shadow-lg rounded-none md:rounded-xl"
                    style={{
                        minHeight: "calc(100vh - 80px)",
                        border: "6px solid #395757",
                        marginTop: "0.5rem",
                        marginRight: "0.5rem",
                        marginBottom: 0,
                    }}>
                    <Outlet />
                </main>
            </div>

            {/* Footer */}
            <div className="w-full">
                <Footer />
            </div>
        </div>
    );
}
