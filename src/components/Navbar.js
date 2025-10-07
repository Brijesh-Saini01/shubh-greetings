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
            className="hidden md:block fixed left-0 top-0 z-50 flex-shrink-0 p-4 text-white overflow-y-auto"
            style={{
                width: "220px",
                height: sidebarHeight,
            }}
        >
            <h2 className="text-xl font-bold mb-6">Shubh1 Greetings</h2>
            
            <nav className="flex flex-col space-y-3">
                <Link to="/" className="hover:underline">
                    Home
                </Link>
                <Link to="/events" className="hover:underline">
                    Events
                </Link>
                <Link to="/about" className="hover:underline">
                    About Us
                </Link>
                <Link to="/wishing" className="hover:underline">
                    Wishing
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
