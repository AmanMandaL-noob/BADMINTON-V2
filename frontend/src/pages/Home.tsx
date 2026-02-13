import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CourtCard from '../components/CourtCard';
import { ChevronRight } from 'lucide-react';

const COURTS = [
    {
        id: 1,
        name: "Thunder Dome",
        location: "Central Arena",
        price: 25,
        image: "https://images.unsplash.com/photo-1626224583764-847890e0b3b0?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Lightning Court",
        location: "East Wing",
        price: 20,
        image: "https://images.unsplash.com/photo-1613918110531-290945a646c1?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Smash Zone",
        location: "West Wing",
        price: 30,
        image: "https://images.unsplash.com/photo-1626224583764-847890e0b3b0?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Table Tennis Arena",
        location: "Sports Complex",
        price: 600,
        image: "https://images.unsplash.com/photo-1534158914592-062992fbe900?q=80&w=2070&auto=format&fit=crop"
    }
];

const Home: React.FC = () => {
    const navigate = useNavigate();

    const handleBookCourt = () => {
        navigate('/courts');
    };

    const handleViewAvailability = () => {
        navigate('/courts');
    };

    return (
        <div className="min-h-screen text-white font-sans selection:bg-primary selection:text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-screen flex items-center pt-16 overflow-hidden">
                {/* Abstract Background - Removed for 3D Scene */}
                {/* <div className="absolute inset-0 bg-dark">
                    <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-secondary/20 rounded-full blur-[120px]" />
                </div> */}

                <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                            Master Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                                Smash Game
                            </span>
                        </h1>
                        <p className="text-gray-400 text-lg md:text-xl max-w-lg">
                            Book premium badminton courts in seconds. Experience professional-grade flooring and lighting for your best game yet.
                        </p>

                        <div className="flex gap-4">
                            <button
                                onClick={handleBookCourt}
                                className="px-8 py-4 bg-primary hover:bg-indigo-600 rounded-xl font-bold text-white shadow-xl shadow-primary/25 transition-all transform hover:scale-105 flex items-center gap-2"
                            >
                                Book a Court <ChevronRight size={20} />
                            </button>
                            <button
                                onClick={handleViewAvailability}
                                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold text-white transition-all"
                            >
                                View Availability
                            </button>
                        </div>
                    </div>

                    <div className="hidden md:block relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-[3rem] transform rotate-6 scale-95 blur-xl" />
                        <img
                            src="https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?q=80&w=1920&auto=format&fit=crop"
                            alt="Badminton Player"
                            className="relative rounded-[2.5rem] border border-white/10 shadow-2xl z-10 transform -rotate-2 hover:rotate-0 transition-all duration-500"
                        />
                        {/* Quick Stats Floating */}
                        <div className="absolute -bottom-8 -left-8 bg-dark/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl z-20 flex gap-6">
                            <div className="text-center">
                                <div className="text-primary font-bold text-2xl">5+</div>
                                <div className="text-gray-400 text-xs uppercase">Courts</div>
                            </div>
                            <div className="w-[1px] bg-white/10" />
                            <div className="text-center">
                                <div className="text-secondary font-bold text-2xl">24/7</div>
                                <div className="text-gray-400 text-xs uppercase">Open</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Courts Section */}
            <section className="py-20 relative">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold mb-2">Featured Courts</h2>
                            <p className="text-gray-400">Select your battleground</p>
                        </div>
                        <button className="text-primary hover:text-white transition-colors flex items-center gap-1 font-medium">
                            View all <ChevronRight size={16} />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {COURTS.map(court => (
                            <CourtCard key={court.id} {...court} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Features/Footer - Simplified */}
            <footer className="py-12 border-t border-white/5">
                <div className="container mx-auto px-6 text-center text-gray-500">
                    <p>© 2026 BadmintonBook. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;
