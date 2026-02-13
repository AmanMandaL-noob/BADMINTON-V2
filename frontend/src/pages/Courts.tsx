import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { MapPin, DollarSign, ChevronRight, Search } from 'lucide-react';

interface Court {
    id: string;
    name: string;
    location: string;
    price: number;
    image?: string;
}

const Courts: React.FC = () => {
    const [courts, setCourts] = useState<Court[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchCourts();
    }, []);

    const fetchCourts = async () => {
        try {
            const response = await fetch('http://localhost:4000/courts');
            if (response.ok) {
                const data = await response.json();
                setCourts(data);
            }
        } catch (error) {
            console.error('Failed to fetch courts', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredCourts = courts.filter(court =>
        court.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        court.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const courtImages = [
        "https://images.unsplash.com/photo-1626224583764-847890e0b3b0?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1613918110531-290945a646c1?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?q=80&w=1920&auto=format&fit=crop"
    ];

    return (
        <div className="min-h-screen text-white font-sans">
            <Navbar />

            <div className="pt-24 pb-12">
                <div className="container mx-auto px-6">
                    {/* Header */}
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Available <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Courts</span>
                        </h1>
                        <p className="text-gray-400 text-lg">Find the perfect court for your next match</p>
                    </div>

                    {/* Search Bar */}
                    <div className="mb-8 max-w-md">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search courts by name or location..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>

                    {/* Courts Grid */}
                    {loading ? (
                        <div className="text-center py-20">
                            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-gray-400">Loading courts...</p>
                        </div>
                    ) : filteredCourts.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-gray-400 text-lg">No courts found matching your search.</p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredCourts.map((court, index) => (
                                <Link
                                    key={court.id}
                                    to={`/courts/${court.id}`}
                                    className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/10"
                                >
                                    {/* Court Image */}
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={court.image || courtImages[index % courtImages.length]}
                                            alt={court.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
                                    </div>

                                    {/* Court Details */}
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                                            {court.name}
                                        </h3>

                                        <div className="space-y-2 mb-4">
                                            <div className="flex items-center gap-2 text-gray-400">
                                                <MapPin size={16} className="text-secondary" />
                                                <span className="text-sm">{court.location}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-400">
                                                <DollarSign size={16} className="text-green-500" />
                                                <span className="text-sm font-semibold text-white">${court.price}/hour</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                            <span className="text-sm text-gray-400">View Details</span>
                                            <ChevronRight size={20} className="text-primary group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Courts;
