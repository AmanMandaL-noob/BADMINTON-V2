import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TimeSlotPicker from '../components/TimeSlotPicker';
import { MapPin, DollarSign, ArrowLeft, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Court {
    id: string;
    name: string;
    location: string;
    price: number;
}

interface TimeSlot {
    startTime: string;
    endTime: string;
    isAvailable: boolean;
}

const CourtDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { session } = useAuth();

    const [court, setCourt] = useState<Court | null>(null);
    const [slots, setSlots] = useState<TimeSlot[]>([]);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [selectedSlots, setSelectedSlots] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchCourtDetails();
        fetchSlots();
    }, [id, selectedDate]);

    const fetchCourtDetails = async () => {
        try {
            const response = await fetch(`http://localhost:4000/courts`);
            if (response.ok) {
                const data = await response.json();
                const foundCourt = data.find((c: Court) => c.id === id);
                setCourt(foundCourt || null);
            }
        } catch (error) {
            console.error('Failed to fetch court details', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchSlots = async () => {
        try {
            const response = await fetch(`http://localhost:4000/courts/${id}/slots?date=${selectedDate}`);
            if (response.ok) {
                const data = await response.json();
                setSlots(data);
            }
        } catch (error) {
            console.error('Failed to fetch slots', error);
        }
    };

    const handleBooking = async () => {
        if (selectedSlots.length === 0) {
            setError('Please select at least one time slot');
            return;
        }

        if (!session) {
            setError('Please login to make a booking');
            navigate('/login');
            return;
        }

        setBooking(true);
        setError('');
        setSuccess('');

        try {
            // Get the first selected slot time
            const startSlot = slots[selectedSlots[0]];
            const hours = selectedSlots.length;

            const token = session.access_token;

            const response = await fetch('http://localhost:4000/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    courtId: id,
                    startTime: startSlot.startTime,
                    hours
                })
            });

            if (response.ok) {
                setSuccess(`Successfully booked ${hours} hour(s)!`);
                setSelectedSlots([]);
                fetchSlots(); // Refresh availability

                // Redirect to bookings after 2 seconds
                setTimeout(() => {
                    navigate('/dashboard');
                }, 2000);
            } else {
                const data = await response.json();
                setError(data.message || 'Failed to create booking');
            }
        } catch (error) {
            setError('An error occurred while booking');
            console.error('Booking error:', error);
        } finally {
            setBooking(false);
        }
    };

    const calculateTotalPrice = () => {
        return selectedSlots.length * (court?.price || 0);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-dark flex items-center justify-center">
                <div className="text-white text-center">
                    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400">Loading court details...</p>
                </div>
            </div>
        );
    }

    if (!court) {
        return (
            <div className="min-h-screen bg-dark flex items-center justify-center">
                <div className="text-white text-center">
                    <p className="text-gray-400 text-xl">Court not found</p>
                    <button
                        onClick={() => navigate('/courts')}
                        className="mt-4 px-6 py-2 bg-primary rounded-lg hover:opacity-90"
                    >
                        Back to Courts
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark text-white font-sans">
            <Navbar />

            <div className="pt-24 pb-12">
                <div className="container mx-auto px-6 max-w-6xl">
                    {/* Back Button */}
                    <button
                        onClick={() => navigate('/courts')}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
                    >
                        <ArrowLeft size={20} />
                        <span>Back to Courts</span>
                    </button>

                    {/* Court Header */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
                        <h1 className="text-4xl font-bold mb-4">{court.name}</h1>
                        <div className="flex flex-wrap gap-6">
                            <div className="flex items-center gap-2 text-gray-300">
                                <MapPin size={20} className="text-secondary" />
                                <span>{court.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <DollarSign size={20} className="text-green-500" />
                                <span className="text-xl font-bold">${court.price}/hour</span>
                            </div>
                        </div>
                    </div>

                    {/* Booking Section */}
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Time Slot Selection */}
                        <div className="lg:col-span-2">
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                <h2 className="text-2xl font-bold mb-6">Select Your Time</h2>

                                {/* Date Picker */}
                                <div className="mb-6">
                                    <label className="block text-gray-400 text-sm font-medium mb-2">
                                        <Calendar size={16} className="inline mr-2" />
                                        Select Date
                                    </label>
                                    <input
                                        type="date"
                                        value={selectedDate}
                                        min={new Date().toISOString().split('T')[0]}
                                        onChange={(e) => {
                                            setSelectedDate(e.target.value);
                                            setSelectedSlots([]);
                                        }}
                                        className="w-full bg-dark/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                    />
                                </div>

                                {/* Time Slot Picker */}
                                <TimeSlotPicker
                                    slots={slots}
                                    selectedSlots={selectedSlots}
                                    onSelectionChange={setSelectedSlots}
                                />
                            </div>
                        </div>

                        {/* Booking Summary */}
                        <div>
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sticky top-24">
                                <h3 className="text-xl font-bold mb-6">Booking Summary</h3>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between text-gray-400">
                                        <span>Court:</span>
                                        <span className="text-white font-medium">{court.name}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>Date:</span>
                                        <span className="text-white font-medium">
                                            {new Date(selectedDate).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>Duration:</span>
                                        <span className="text-white font-medium">
                                            {selectedSlots.length} hour(s)
                                        </span>
                                    </div>
                                    <div className="pt-4 border-t border-white/10 flex justify-between text-lg">
                                        <span className="font-bold">Total:</span>
                                        <span className="font-bold text-primary">
                                            ${calculateTotalPrice()}
                                        </span>
                                    </div>
                                </div>

                                {error && (
                                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
                                        {error}
                                    </div>
                                )}

                                {success && (
                                    <div className="mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-500 text-sm">
                                        {success}
                                    </div>
                                )}

                                <button
                                    onClick={handleBooking}
                                    disabled={selectedSlots.length === 0 || booking}
                                    className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {booking ? 'Booking...' : 'Book Now'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourtDetail;
