import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();
    const [sportsDropdownOpen, setSportsDropdownOpen] = useState(false);

    const handleSignOut = async () => {
        await signOut();
        navigate('/');
    };

    return (
        <nav className="w-full h-16 bg-dark/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-6 fixed top-0 z-50">
            <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-tr from-primary to-secondary rounded-lg flex items-center justify-center text-white font-bold text-lg">
                    B
                </div>
                <span className="text-xl font-bold tracking-tight text-white">Badminton<span className="text-primary">Book</span></span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
                {user && (
                    <>
                        {/* Sports Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setSportsDropdownOpen(true)}
                            onMouseLeave={() => setSportsDropdownOpen(false)}
                        >
                            <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center gap-1">
                                Sports <ChevronDown size={16} />
                            </button>

                            {sportsDropdownOpen && (
                                <div className="absolute top-full mt-2 left-0 w-48 bg-dark/95 backdrop-blur-md border border-white/10 rounded-lg shadow-xl overflow-hidden">
                                    <Link
                                        to="/courts?sport=badminton"
                                        className="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                    >
                                        🏸 Badminton
                                    </Link>
                                    <Link
                                        to="/courts?sport=tabletennis"
                                        className="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors border-t border-white/10"
                                    >
                                        🏓 Table Tennis
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Courts Link */}
                        <Link to="/courts" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            Courts
                        </Link>

                        {/* My Bookings Link */}
                        <Link to="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            My Bookings
                        </Link>
                    </>
                )}
            </div>

            <div className="flex items-center gap-4">
                {user ? (
                    <>
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10">
                            <User size={16} className="text-primary" />
                            <span className="text-sm text-white font-medium">
                                {user.user_metadata?.name || user.email?.split('@')[0]}
                            </span>
                        </div>
                        <button
                            onClick={handleSignOut}
                            className="px-4 py-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors flex items-center gap-2"
                        >
                            <LogOut size={16} />
                            Sign Out
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            Login
                        </Link>
                        <Link to="/signup" className="px-4 py-2 text-sm font-medium bg-white text-dark rounded-md hover:bg-gray-100 transition-colors shadow-lg shadow-white/10">
                            Sign Up
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
