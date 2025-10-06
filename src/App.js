import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/layout";  // Correct filename casing
// import Footer from "./components/Footer";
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
      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Layout renders navbar, sidebar, and outlet */}
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutUs />} />
            <Route path="contact" element={<ContactUs />} />
            <Route path="privacy" element={<PrivacySecurity />} />
            <Route path="events" element={<Events />} />
            <Route
              path="wishing"
              element={
                <ProtectedRoute>
                  <Wishing />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>       
      </div>
    </Router>
  );
}

export default App;
