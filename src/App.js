// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
// If you have a Sidebar component, uncomment the next line and the <Sidebar /> usage below
// import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Layout from "./components/layout";
// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

// pages
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import PrivacySecurity from "./pages/PrivacySecurity";
import Events from "./pages/Events";
import Wishing from "./pages/Wishing";

function App() {
  return (
    <Router>
      {/* Page container: column flex keeps footer at bottom */}
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />

        {/* Main area: a horizontal flex so we can have a left sidebar + content */}
        <div className="flex flex-1">
          {/* Left Sidebar (hidden on small screens) */}
          {/* Uncomment if you create a Sidebar component */}
          {/* <aside className="w-64 bg-white border-r hidden md:block">
            <Sidebar />
          </aside> */}

          {/* Main content: takes remaining space and pushes footer to bottom */}
          <main className="flex-1 p-6">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/privacy" element={<PrivacySecurity />} />
              <Route path="/events" element={<Events />} />
              <Route
                path="/wishing"
                element={
                  <ProtectedRoute>
                    <Wishing />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </div>

        {/* Footer (placed after main so it's always at the bottom). 
            If you want a fixed footer instead, add `fixed bottom-0 left-0 w-full` to Footer element and add bottom padding to <main>. */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
