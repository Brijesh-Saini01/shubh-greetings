import React, {useState, UseEffect, useRef} from "react";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Header Section */}
          <div className="text-center">
              <h1
                  className="text-5xl font-bold text-center py-4 my-4 decoration-[#0A524C] underline-offset-4"
                  style={{
                      fontFamily: "'Great Vibes', cursive",
                      color: "#0A524C",
                      textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
                  }}
              >
                  <Link to="/" style={{ color: "#0A524C", textDecoration: "none" }}>
                      About Us
                  </Link>
              </h1>
              <h3 className="mt-3 text-lg md:text-xl" style={{ color: "#333" }}>
                  Welcome to{" "}
                  <span
                      style={{
                          fontFamily: "'Great Vibes', cursive",
                          color: "#0A524C",
                          textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
                          fontSize: "1.8rem", // Matches text-5xl (approximately 3rem)
                          fontWeight: "700", // Matches font-bold
                          textDecoration: "none",
                      }}
                  >
                      Shubh Greetings
                  </span>{" "}
                  – Celebrate Every Festival with Love & Warm Wishes
              </h3>
          </div>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-10">
        {/* Text Content */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-[#0A524C] mb-4">Who We Are</h2>
          <p className="mb-4">
            At <strong>Shubh Greetings</strong>, we believe that festivals bring joy,
            unity, and positivity. Our mission is to help people celebrate every
            occasion by sharing heartfelt greetings, messages, and wishes with their
            loved ones.
          </p>

          <h2 className="text-2xl font-bold text-[#0A524C]  mb-4">Our Vision</h2>
          <p className="mb-4">
            We aim to be the one-stop destination for all festival wishes —
            whether it’s Diwali, Holi, Eid, Christmas, or New Year. With creative
            and personalized greetings, we spread happiness across cultures and
            communities.
          </p>

          <h2 className="text-2xl font-bold text-[#0A524C]  mb-4">Why Choose Us</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>✨ Unique Festival Greetings</li>
            <li>✨ Easy to Share on Social Media</li>
            <li>✨ Beautifully Designed Wishes</li>
            <li>✨ Mobile-Friendly & Responsive Website</li>
          </ul>
        </div>

        {/* Image Section */}
        <div className="flex-1 text-center">
          <img
            src="https://senseearth.co.uk/wp-content/uploads/2021/05/diwali-festival.jpeg"
            alt="Festival Celebration"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>


    </div>
  );
};

export default AboutUs;