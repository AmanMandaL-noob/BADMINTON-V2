import React from 'react';

interface CourtCardProps {
    name: string;
    image: string;
    price: number;
    location: string;
}

const CourtCard: React.FC<CourtCardProps> = ({ name, image, price, location }) => {
    return (
        <div className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20">
            <div className="aspect-video w-full overflow-hidden">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 w-full p-4">
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-secondary text-xs font-bold uppercase tracking-wider mb-1">{location}</p>
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{name}</h3>
                        <p className="text-gray-400 text-sm">Professional Grade Court</p>
                    </div>
                    <div className="text-right">
                        <span className="text-2xl font-bold text-white">${price}</span>
                        <span className="text-gray-400 text-xs block">/ hour</span>
                    </div>
                </div>
            </div>

            {/* Glare effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 bg-gradient-to-tr from-white/5 to-transparent skew-x-12" />
        </div>
    );
};

export default CourtCard;
