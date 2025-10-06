import React from "react";

function Footer() {
    return (
        <footer
            className="bg-gradient-to-r from-[#06403B] via-[#3F6668] to-[#2E4D4F] text-white py-6 px-4 m-0"
            style={{ minHeight: "auto" }}
        >
            {/* Full-width columns without max container to avoid side gutters */}
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-yellow-400">About Us</h3>
                    <p className="text-sm text-gray-200 leading-tight m-0">
                        We create customized Diwali greeting cards to make your celebrations shine brighter.
                    </p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-yellow-400">Quick Links</h3>
                    <ul className="space-y-1 text-sm text-gray-200 m-0 p-0">
                        <li><a href="/" className="hover:text-yellow-400 transition-colors">Home</a></li>
                        <li><a href="/events" className="hover:text-yellow-400 transition-colors">Events</a></li>
                        <li><a href="/help" className="hover:text-yellow-400 transition-colors">Help</a></li>
                        <li><a href="/privacy" className="hover:text-yellow-400 transition-colors">Privacy & Security</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-yellow-400">Contact</h3>
<<<<<<< HEAD
                    <p className="text-sm text-gray-200 m-0">📧 support@shubhgreetings.com</p>
                    <p className="text-sm text-gray-200 m-0">📞 +91 9876543210</p>
=======
                    <p className="text-sm text-gray-300">📧 support@shubhgreetings.com</p>
                    <p className="text-sm text-gray-300">📞 +91 9782478189</p>
>>>>>>> 5931e5f366e819ecd25cc319dcc1151ad8040f0f
                </div>
            </div>

            <div className="text-center text-xs text-gray-300 border-t border-gray-600 pt-3 m-0">
                © {new Date().getFullYear()} <span className="text-yellow-400">Shubh Greetings</span>. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;
