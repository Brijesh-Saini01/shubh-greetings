import React, { useState, useEffect, useRef } from "react";

function HomePage() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const slideRef = useRef(null);

    const images = [
        "https://via.placeholder.com/800x300?text=Image+1",
        "https://via.placeholder.com/800x300?text=Image+2",
        "https://via.placeholder.com/800x300?text=Image+3",
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [images.length]);

    useEffect(() => {
        if (slideRef.current) {
            slideRef.current.style.transition = "transform 0.5s ease-in-out";
            slideRef.current.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
    }, [currentSlide]);

    const cards = Array.from({ length: 15 }, (_, index) => ({
        id: index + 1,
        title: `Card ${index + 1}`,
        description: "A stunning Diwali greeting card with vibrant colors and festive designs.",
        image: `https://via.placeholder.com/300x200?text=Card+${index + 1}`,
    }));

    return (
        <div className="min-h-screen bg-gray-50">
            <h1 className="text-3xl font-bold text-center py-4 text-gray-800">Shubh Greetings</h1>
            <div className="relative mb-4 overflow-hidden">
                <div
                    ref={slideRef}
                    className="flex w-full"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {images.map((src, index) => (
                        <img
                            key={index}
                            src={src}
                            alt={`Slide ${index + 1}`}
                            className="w-full h-64 object-cover flex-shrink-0"
                        />
                    ))}
                </div>
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            className={`w-3 h-3 rounded-full ${currentSlide === index ? "bg-blue-600" : "bg-gray-400"
                                }`}
                            onClick={() => setCurrentSlide(index)}
                        ></button>
                    ))}
                </div>
            </div>
            <div className="px-2 pb-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {cards.map((card) => (
                        <div
                            key={card.id}
                            className="bg-gray-100 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                        >
                            <img
                                src={card.image}
                                alt={card.title}
                                className="w-full h-48 object-cover rounded-t-lg"
                            />
                            <div className="p-3">
                                <h3 className="text-md font-semibold mb-1">{card.title}</h3>
                                <p className="text-sm text-gray-600">{card.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HomePage;