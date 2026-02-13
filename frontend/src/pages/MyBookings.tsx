import React, { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, XCircle, User as UserIcon } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';

interface Booking {
    id: string;
    court: {
        name: string;
        location: string;
        price: number;
    };
    slot: {
        startTime: string;
        endTime: string;
    };
    status: string;
    createdAt: string;
}

const MyBookings: React.FC = () => {
    const { user, session } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        if (!session) return;

        try {
            const response = await fetch('http://localhost:4000/bookings/my', {
                headers: {
                    'Authorization': `Bearer ${session.access_token}`
                }
            });
            if (response.ok) {
                const data = await response.json();
                setBookings(data);
            }
        } catch (error) {
            console.error('Failed to fetch bookings', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (id: string) => {
        if (!confirm("Are you sure you want to cancel this booking?")) return;

        if (!session) return;

        try {
            const response = await fetch(`http://localhost:4000/bookings/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${session.access_token}`
                }
            });
            if (response.ok) {
                setBookings(prev => prev.filter(b => b.id !== id));
            }
        } catch (error) {
            console.error("Failed to cancel", error);
        }
    }

    useEffect(() => {
        fetchBookings();
    }, [session]);

    // Group bookings by time
    const activeBookings = bookings.filter(b => new Date(b.slot.startTime) > new Date());
    const pastBookings = bookings.filter(b => new Date(b.slot.startTime) <= new Date());

    // Calculate booking duration in hours
    const calculateDuration = (startTime: string, endTime: string) => {
        const start = new Date(startTime);
        const end = new Date(endTime);
        const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
        return Math.round(hours);
    };

    return (
        <div className="min-h-screen text-white font-sans pt-20">
            <Navbar />

            <div className="container mx-auto px-6 py-10">
                {/* User Profile Section */}
                {user && (
                    <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-white/10 rounded-2xl p-6 mb-8">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                                <UserIcon size={32} className="text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold">{user.user_metadata?.name || 'User'}</h2>
                                <p className="text-gray-400">{user.email}</p>
                            </div>
                            <div className="ml-auto flex gap-8">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-primary">{bookings.length}</div>
                                    <div className="text-sm text-gray-400">Total Bookings</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-secondary">{activeBookings.length}</div>
                                    <div className="text-sm text-gray-400">Upcoming</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <h1 className="text-3xl font-bold mb-8">My Bookings</h1>

                {loading ? (
                    <div className="text-center py-20 text-gray-400">Loading your history...</div>
                ) : (
                    <div className="space-y-12">

                        {/* Active Bookings Section */}
                        <section>
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                Upcoming Matches
                            </h2>

                            {activeBookings.length === 0 ? (
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center text-gray-400">
                                    No upcoming bookings. Time to hit the court!
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {activeBookings.map(booking => {
                                        const duration = calculateDuration(booking.slot.startTime, booking.slot.endTime);
                                        const totalPrice = booking.court.price * duration;

                                        return (
                                            <div key={booking.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/50 transition-all group relative overflow-hidden">
                                                <div className="flex justify-between items-start mb-4">
                                                    <div>
                                                        <h3 className="font-bold text-lg">{booking.court.name}</h3>
                                                        <div className="flex items-center gap-1 text-sm text-gray-400">
                                                            <MapPin size={14} /> {booking.court.location}
                                                        </div>
                                                    </div>
                                                    <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-1 rounded-full border border-primary/20">
                                                        {booking.status}
                                                    </span>
                                                </div>

                                                <div className="space-y-2 mb-4">
                                                    <div className="flex items-center gap-2 text-gray-300">
                                                        <Calendar size={16} className="text-secondary" />
                                                        {new Date(booking.slot.startTime).toLocaleDateString()}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-gray-300">
                                                        <Clock size={16} className="text-secondary" />
                                                        {new Date(booking.slot.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                                                        {new Date(booking.slot.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </div>
                                                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                                                        <span className="text-sm text-gray-400">Duration:</span>
                                                        <span className="text-white font-semibold">{duration} hour(s)</span>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-400">Total Price:</span>
                                                        <span className="text-primary font-bold text-lg">${totalPrice}</span>
                                                    </div>
                                                </div>

                                                <button
                                                    onClick={() => handleCancel(booking.id)}
                                                    className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                                                >
                                                    <XCircle size={16} /> Cancel Booking
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </section>

                        {/* Past Bookings Section */}
                        <section>
                            <h2 className="text-xl font-bold mb-6 text-gray-400">History</h2>
                            <div className="space-y-4">
                                {pastBookings.length === 0 && <p className="text-gray-500">No past bookings yet.</p>}
                                {pastBookings.map(booking => (
                                    <div key={booking.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl opacity-60 hover:opacity-100 transition-opacity">
                                        <div>
                                            <h4 className="font-bold">{booking.court.name}</h4>
                                            <p className="text-sm text-gray-400">{new Date(booking.slot.startTime).toLocaleDateString()} • {new Date(booking.slot.startTime).toLocaleTimeString()}</p>
                                        </div>
                                        <span className="text-sm text-gray-500">Completed</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>
                )}
            </div>
        </div>
    );
};

export default MyBookings;
