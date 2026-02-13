import React, { useState } from 'react';
import { Clock, Check } from 'lucide-react';

interface TimeSlot {
    startTime: string;
    endTime: string;
    isAvailable: boolean;
}

interface TimeSlotPickerProps {
    slots: TimeSlot[];
    selectedSlots: number[];
    onSelectionChange: (selectedIndexes: number[]) => void;
}

const TimeSlotPicker: React.FC<TimeSlotPickerProps> = ({ slots, selectedSlots, onSelectionChange }) => {
    const [rangeStart, setRangeStart] = useState<number | null>(null);

    const formatTime = (time: string) => {
        return new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
    };

    const handleSlotClick = (index: number, isAvailable: boolean) => {
        if (!isAvailable) return;

        // If no range start, set it
        if (rangeStart === null) {
            setRangeStart(index);
            onSelectionChange([index]);
            return;
        }

        // If clicking the same slot, deselect
        if (rangeStart === index) {
            setRangeStart(null);
            onSelectionChange([]);
            return;
        }

        // Create range from rangeStart to current index
        const start = Math.min(rangeStart, index);
        const end = Math.max(rangeStart, index);

        // Check if all slots in range are available and consecutive
        let isValidRange = true;
        const rangeIndexes: number[] = [];

        for (let i = start; i <= end; i++) {
            if (!slots[i]?.isAvailable) {
                isValidRange = false;
                break;
            }
            rangeIndexes.push(i);
        }

        if (isValidRange) {
            onSelectionChange(rangeIndexes);
            setRangeStart(null); // Reset for next selection
        } else {
            // If range is invalid, start new selection
            setRangeStart(index);
            onSelectionChange([index]);
        }
    };

    const clearSelection = () => {
        setRangeStart(null);
        onSelectionChange([]);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Clock size={20} className="text-primary" />
                    Available Time Slots
                </h3>
                {selectedSlots.length > 0 && (
                    <button
                        onClick={clearSelection}
                        className="text-sm text-red-400 hover:text-red-300 transition-colors"
                    >
                        Clear Selection
                    </button>
                )}
            </div>

            {/* Instructions */}
            <div className="mb-4 p-3 bg-primary/10 border border-primary/20 rounded-lg text-sm text-gray-300">
                <p className="mb-1"><Check size={14} className="inline text-primary mr-1" /> Click a time slot to start</p>
                <p><Check size={14} className="inline text-primary mr-1" /> Click another to select a range of hours</p>
            </div>

            {/* Time Slots Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {slots.map((slot, index) => {
                    const isSelected = selectedSlots.includes(index);
                    const isRangeStart = rangeStart === index;

                    return (
                        <button
                            key={index}
                            onClick={() => handleSlotClick(index, slot.isAvailable)}
                            disabled={!slot.isAvailable}
                            className={`
                                relative p-4 rounded-lg border-2 transition-all font-medium text-sm
                                ${!slot.isAvailable
                                    ? 'bg-white/5 border-white/5 text-gray-600 cursor-not-allowed'
                                    : isSelected
                                        ? 'bg-primary/20 border-primary text-primary shadow-lg shadow-primary/20 scale-105'
                                        : isRangeStart
                                            ? 'bg-secondary/20 border-secondary text-secondary'
                                            : 'bg-white/5 border-white/10 text-white hover:border-primary/50 hover:bg-primary/10 cursor-pointer'
                                }
                            `}
                        >
                            <div className="flex flex-col items-center">
                                <div className="font-bold">
                                    {formatTime(slot.startTime)}
                                </div>
                                <div className="text-xs opacity-70">
                                    {formatTime(slot.endTime)}
                                </div>
                            </div>

                            {isSelected && (
                                <div className="absolute top-1 right-1">
                                    <Check size={16} className="text-primary" />
                                </div>
                            )}

                            {!slot.isAvailable && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-xs font-semibold bg-red-500/20 px-2 py-1 rounded">
                                        Booked
                                    </span>
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Selection Summary */}
            {selectedSlots.length > 0 && (
                <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-300">Selected Time:</span>
                        <span className="font-bold text-primary">
                            {formatTime(slots[selectedSlots[0]].startTime)} - {formatTime(slots[selectedSlots[selectedSlots.length - 1]].endTime)}
                        </span>
                    </div>
                    <div className="flex items-center justify-between text-sm mt-2">
                        <span className="text-gray-300">Duration:</span>
                        <span className="font-bold text-white">{selectedSlots.length} hour(s)</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TimeSlotPicker;
