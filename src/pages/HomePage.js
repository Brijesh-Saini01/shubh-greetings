import React, { useState, useEffect, useRef } from "react";

function HomePage() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const slideRef = useRef(null);

    const images = [
        "https://media.istockphoto.com/id/1277110178/photo/christmas-background-with-blank-notebook-surrounded-by-christmas-decorations-letter-to-santa.jpg?s=612x612&w=0&k=20&c=Nj6PSPfBp0c_ZBAMyoGqoSHT17m4WlSmiZg-V22ruoU=",
        "https://media.istockphoto.com/id/1282327181/photo/festive-xmas-decorations-homemade-gingerbread-cookies-fir-branches-on-natural-beige-background.jpg?s=612x612&w=0&k=20&c=W-wkjZ31SjrOlzNf1h5NU8WHJkDqXAbbYopd80iLfeY=",
        "https://media.istockphoto.com/id/1283210652/photo/festive-xmas-decorations-gingerbread-cookies-empty-wgite-card-on-natural-beige-background.jpg?s=612x612&w=0&k=20&c=ru87-NTS24hkbLy7zO1udoUx85c_AKvviV1Pul9X804=",
        "https://media.istockphoto.com/id/894319138/photo/festive-christmas-border-with-red-balls-on-fir-branches-and-snowflakes-with-snow-on-rustic.jpg?s=612x612&w=0&k=20&c=MfJilrtgB8thoJANJKRJm29BwxZzPDhMr0u0MUfjjyU=",
        "https://images.pexels.com/photos/5498382/pexels-photo-5498382.jpeg",
        "https://media.istockphoto.com/id/176105646/photo/christmas-list.jpg?s=612x612&w=0&k=20&c=O5WXL1CRBdYzvdYGBQS3vVV-1CUcXi1NPRlwja2kSc4=",
        "https://media.istockphoto.com/id/1444163041/photo/flat-lay-of-blank-brown-notebook-with-christmas-decoration-and-plaid.jpg?s=612x612&w=0&k=20&c=The0SXZ6-3Gld2wAdd9s2ABVVE5RU13YlRo8lTTMV-8=",
        "https://media.istockphoto.com/id/1199456672/photo/beautiful-flat-lay-with-lots-of-decor-and-notepad.jpg?s=612x612&w=0&k=20&c=OlvuvhBjKGXhsrqclSZp6BjLzGsjXtMz2xegrD-vpHs=",
        "https://media.istockphoto.com/id/1444163158/photo/flat-lay-of-blank-brown-notebook-with-christmas-decoration-and-plaid.jpg?s=612x612&w=0&k=20&c=A24LQlE1BZjaRqJitFgdfeJJDrLkZ69elsbkgKle6u4=",
    ];

    // clone first image at the end for smooth looping
    const slides = [...images, images[0]];
    const totalSlides = slides.length;

    // Auto slide every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => prev + 1);
            setIsTransitioning(true);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    // Handle transition end (infinite loop logic)
    useEffect(() => {
        const handleTransitionEnd = () => {
            if (currentSlide === totalSlides - 1) {
                setIsTransitioning(false);
                setCurrentSlide(0);
            }
        };

        const node = slideRef.current;
        if (node) node.addEventListener("transitionend", handleTransitionEnd);
        return () => node && node.removeEventListener("transitionend", handleTransitionEnd);
    }, [currentSlide, totalSlides]);

    // Manual navigation (optional)
    const handleDotClick = (index) => {
        setCurrentSlide(index);
        setIsTransitioning(true);
    };

    // Example cards below carousel
    const cards = [
        {
            id: 1,
            title: "Diwali – Festival of Lights",
            description: "Illuminate your home with diyas, sweets, and celebrations filled with golden joy.",
            image: "https://images.pexels.com/photos/1580085/pexels-photo-1580085.jpeg",
        },
        {
            id: 2,
            title: "Dhanteras – Auspicious Shopping",
            description: "Begin the Diwali season with sacred gold, silver, and prosperity-filled purchases.",
            image: "https://images.pexels.com/photos/7686373/pexels-photo-7686373.jpeg",
        },
        {
            id: 3,
            title: "Choti Diwali / Naraka Chaturdashi",
            description: "Light lamps and cleanse negativity, welcoming bright beginnings and divine blessings.",
            image: "https://images.pexels.com/photos/4078516/pexels-photo-4078516.jpeg",
        },
        {
            id: 4,
            title: "Govardhan Puja / Annakut",
            description: "Offer gratitude to Lord Krishna with feasts and devotion after Diwali night.",
            image: "https://images.pexels.com/photos/8818667/pexels-photo-8818667.jpeg",
        },
        {
            id: 5,
            title: "Balipratipada (Padwa)",
            description: "Celebrate the victory of good and honor divine energy through rituals and sweets.",
            image: "https://media.istockphoto.com/id/1135541645/photo/gudi-padwa-marathi-new-year.jpg?s=612x612&w=0&k=20&c=AXpU5NRD7kr9mOLvkXrZ342yyKK5DBx5DYCWYJYgDQc=",
        },
        {
            id: 6,
            title: "Holi – Festival of Colors",
            description: "Splash vibrant hues of joy, laughter, and togetherness in this festival of colors.",
            image: "https://images.pexels.com/photos/3906333/pexels-photo-3906333.jpeg",
        },
        {
            id: 7,
            title: "Raksha Bandhan – Sibling Bond",
            description: "Celebrate the eternal bond of love, protection, and trust between brothers and sisters.",
            image: "https://media.istockphoto.com/id/2165186210/photo/raksha-bandhan-background-with-an-elegant-rakhi-a-traditional-indian-wrist-band-which-is-a.jpg?b=1&s=612x612&w=0&k=20&c=JuozDpRsV7c5SpoO-vLvgIP3jrnCnSl6tmVfc_HwuL8=",
        },
        {
            id: 8,
            title: "Navratri / Garba Nights",
            description: "Dance to the beats of devotion and adorn yourself in nine colors of celebration.",
            image: "https://media.istockphoto.com/id/1344135367/photo/idol-of-hindu-goddess-durga-during-bengals-durga-puja-festival.jpg?s=612x612&w=0&k=20&c=4W1O-u6bNyf7ysElts8j7d-wj87qsl7c9-sAV_yg_SE=",
        },
        {
            id: 9,
            title: "Ganesh Chaturthi",
            description: "Welcome Lord Ganesha with devotion, music, and eco-friendly idols of love.",
            image: "https://images.pexels.com/photos/2872081/pexels-photo-2872081.jpeg",
        },
        {
            id: 10,
            title: "Durga Puja / Navadurgas",
            description: "Invoke divine strength and beauty through pandals, art, and celebration of the Goddess.",
            image: "https://images.pexels.com/photos/33916193/pexels-photo-33916193.jpeg",
        },
        {
            id: 11,
            title: "Karva Chauth",
            description: "Fasting with love, devotion, and moonlit blessings for the long life of loved ones.",
            image: "https://media.istockphoto.com/id/1329351539/photo/celebrating-karva-chauth-at-night.jpg?s=612x612&w=0&k=20&c=wOeLNppe6abmz0q1OMgCk05dp6VvCOAkDREMG76AHoY=",
        },
        {
            id: 12,
            title: "Teej – Monsoon Festival",
            description: "Celebrate womanhood, greenery, and devotion with swings, songs, and mehendi.",
            image: "https://media.istockphoto.com/id/530428841/photo/banyan-tree.jpg?s=612x612&w=0&k=20&c=jlqYkIRAvb-tlQZAFFtuFaTjc1DBDrIVHZ1BMe91eUQ=",
        },
        {
            id: 13,
            title: "Lohri / Makar Sankranti",
            description: "Warm your hearts around bonfires and soar kites high to mark the harvest season.",
            image: "https://media.istockphoto.com/id/1196910575/photo/handmade-kites-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=qkZf3XnHZXxWB4EwU2PGPjhAcCKmTASzAq3jy9Ws6Hs=",
        },
        {
            id: 14,
            title: "Baisakhi / Vaisakhi",
            description: "Harvest happiness with vibrant bhangra, golden fields, and cheerful festivities.",
            image: "https://media.istockphoto.com/id/1205769507/photo/artist-perform-with-indian-music-instrument-dhol-in-open-stage.jpg?b=1&s=612x612&w=0&k=20&c=EMr8faoRUMnCOEcNNnxsOmkKMoXm3MowA8yr_hH4Apk=",
        },
        {
            id: 15,
            title: "Dussehra / Vijayadashami",
            description: "Cherish togetherness, prayers, and feasts that radiate peace and gratitude.",
            image: "https://images.pexels.com/photos/13919587/pexels-photo-13919587.jpeg",
        },
        {
            id: 16,
            title: "Ganga Dussehra / Ganga Puja",
            description: "Offer prayers to the holy river and bathe in its purity for divine blessings.",
            image: "https://images.pexels.com/photos/33924752/pexels-photo-33924752.jpeg",
        },
        {
            id: 17,
            title: "Maha Shivaratri",
            description: "Fast, meditate, and chant to honor Lord Shiva on this powerful night of devotion.",
            image: "https://images.pexels.com/photos/2072577/pexels-photo-2072577.jpeg",
        },
        {
            id: 18,
            title: "Janmashtami – Krishna’s Birth",
            description: "Celebrate Krishna’s birth with songs, dance, and the joyful breaking of Dahi Handi.",
            image: "https://media.istockphoto.com/id/1195948043/photo/hindu-god-krishna-on-blue-background.jpg?s=612x612&w=0&k=20&c=bcFqYrd_tZ8mgrELC7oll1HvQs60djzOpFXLtMSsMDs=",
        },
        {
            id: 19,
            title: "Onam / Vishu",
            description: "Welcome prosperity with pookalams, boat races, and grand feasts of Kerala.",
            image: "https://images.pexels.com/photos/5410418/pexels-photo-5410418.jpeg",
        },
        {
            id: 20,
            title: "Bhai Dooj / Bhau Beej",
            description: "Reaffirm sibling love through rituals, sweets, and heartfelt blessings.",
            image: "https://media.istockphoto.com/id/1745831477/photo/siblings-decorating-plate-with-flowers-at-home.jpg?b=1&s=612x612&w=0&k=20&c=2uvvc6rFF0-qyZpJZ__HDx8BUVgl6JW-bk7xEEr0ir8=",
        },
    ];




    return (
        <div className="min-h-screen  mb-4 bg-gray-50">
            <h1
                className="text-5xl  font-bold text-center py-4 my-4"
                style={{
                    fontFamily: "'Great Vibes', cursive",
                    color: "#0C6E6D",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
                }}
            >
                Shubh Greetings
            </h1>


            {/* Carousel Section */}
            <div className="relative mb-10 overflow-hidden w-full bg-gray-200">
                <div
                    ref={slideRef}
                    className="flex w-full"
                    style={{
                        transform: `translateX(-${currentSlide * 100}%)`,
                        transition: isTransitioning ? "transform 0.6s ease-in-out" : "none",
                    }}
                >
                    {slides.map((src, index) => (
                        <img
                            key={index}
                            src={src}
                            alt={`Slide ${index}`}
                            className="w-full h-[80vh] object-cover flex-shrink-0"
                        />
                    ))}
                </div>

               
            </div>

            {/* Cards Section */}
            <div className="grid grid-cols-1 ml-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {cards.map((card) => (
                    <div
                        key={card.id}
                        className="bg-gradient-to-b from-yellow-100 via-yellow-50 to-white border border-yellow-300 shadow-lg rounded-lg hover:shadow-2xl transition-transform transform hover:scale-105"
                    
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
    );
}

export default HomePage;
