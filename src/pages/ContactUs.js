import React, { useState, useRef } from "react";
import emailjs from '@emailjs/browser';
import { Link } from "react-router-dom";
import HomePage from "./HomePage";

function ContactUs() {
    const [alertMessage, setAlertMessage] = useState('');
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            'service_m5j49vg',
            'template_k9cg9sv',
            form.current,
            'QjJ7fKqSOEzq67FS6'
        )
            .then(
                () => {
                    setAlertMessage('Your message has been sent successfully!');
                    e.target.reset();
                    setTimeout(() => {
                        setAlertMessage('');
                    }, 10000); // Alert disappears after 10 seconds
                },
                (error) => {
                    setAlertMessage('Failed to send message. Please try again.');
                    setTimeout(() => {
                        setAlertMessage('');
                    }, 10000); // Alert disappears after 10 seconds
                    console.log('FAILED...', error.text);
                }
            );
    };

    return (
        <>
            {/* Alert message popup */}
            {alertMessage && (
                <div style={{
                    position: 'fixed',
                    top: '20px',
                    right: '20px',
                    backgroundColor: '#0A524C',
                    color: 'white',
                    padding: '15px 25px',
                    borderRadius: '8px',
                    zIndex: 1000,
                    boxShadow: '0 0 10px rgba(0,0,0,0.3)',
                    fontWeight: '600',
                    fontSize: '16px'
                }}>
                    {alertMessage}
                </div>
            )}

            {/* Page header */}
            <div className="m-0 p-0">
                <div className="max-w-2xl w-full mx-auto flex flex-col items-center text-center px-4">
                    <img
                        src="https://media.geeksforgeeks.org/wp-content/uploads/20230822131732/images.png"
                        alt="Welcome to our Contact Us page"
                        className="max-w-2xl w-full h-auto rounded-lg"
                    />
                    <h1 className="mt-4 text-4xl font-bold">Get in Touch With Us</h1>
                    <p className="text-lg max-w-xl mt-2">We're here to answer any questions you may have.</p>
                </div>
            </div>

            {/* Contact form */}
            <div className="m-0 p-0">
                <div className="w-full max-w-2xl mx-auto px-4 box-border">
                    <div className="w-full">
                        <h2 className="text-2xl font-semibold mb-4">Your Details</h2>

                        <div className="rounded-xl border border-transparent focus-within:border-[#0A524C] focus-within:bg-[#E6F4F3] transition-colors duration-300 p-4">
                            <form className="w-full space-y-6" ref={form} onSubmit={sendEmail}>
                                <div>
                                    <label htmlFor="name" className="block text-lg font-medium mb-1">Name:</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="form_name"
                                        required
                                        className="w-full border border-gray-300 rounded-md p-3 text-base outline-none focus:border-[#0A524C] focus:ring-2 focus:ring-[#0A524C] transition"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-lg font-medium mb-1">Email:</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="from_email"
                                        required
                                        className="w-full border border-gray-300 rounded-md p-3 text-base outline-none focus:border-[#0A524C] focus:ring-2 focus:ring-[#0A524C] transition"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-lg font-medium mb-1">Phone:</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="from_phone"
                                        value={'xxxxxx'}
                                        className="w-full border border-gray-300 rounded-md p-3 text-base outline-none focus:border-[#0A524C] focus:ring-2 focus:ring-[#0A524C] transition"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-lg font-medium mb-1">Message:</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="4"
                                        required
                                        className="w-full border border-gray-300 rounded-md p-3 text-base outline-none focus:border-[#0A524C] focus:ring-2 focus:ring-[#0A524C] transition"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="bg-[#0A524C] hover:bg-[#3f7a7a] text-white font-semibold py-3 px-6 rounded-md transition-colors w-full"
                                >
                                    Submit
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default ContactUs;
