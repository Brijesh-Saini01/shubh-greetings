import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
    const [sidebarHeight, setSidebarHeight] = useState("100vh");

    useEffect(() => {
        const updateSidebarHeight = () => {
            const footer = document.querySelector("footer");
            if (footer) {
                const footerTop = footer.getBoundingClientRect().top + window.scrollY;
                const sidebarTop = 0;
                const availableHeight = footerTop - sidebarTop;
                setSidebarHeight(`${availableHeight}px`);
            }
        };

        window.addEventListener("scroll", updateSidebarHeight);
        window.addEventListener("resize", updateSidebarHeight);
        updateSidebarHeight();

        return () => {
            window.removeEventListener("scroll", updateSidebarHeight);
            window.removeEventListener("resize", updateSidebarHeight);
        };
    }, []);

    return (
        <aside
            className="flex-shrink-0 p-4 text-white fixed left-0 top-0 z-10"
            style={{
                width: "220px",
                background: "#5F9EA0",
                height: sidebarHeight,
                overflowY: "auto",
            }}
        >
            <h2 className="text-xl font-bold mb-6">Shubh Greetings</h2>
            <nav className="flex flex-col space-y-3">
                <Link to="/" className="hover:underline">
                    Home
                </Link>
                <Link to="/events" className="hover:underline">
                    Events
                </Link>
                <Link to="/about" className="hover:underline">
                    About
                </Link>
                <Link to="/contact" className="hover:underline">
                    Contact Us
                </Link>
                <Link to="/privacy" className="hover:underline">
                    Privacy & Security
                </Link>
            </nav>
        </aside>
    );
}

export default Navbar;