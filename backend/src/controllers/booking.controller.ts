import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface AuthRequest extends Request {
    user?: any;
}

export const createBooking = async (req: AuthRequest, res: Response) => {
    const { courtId, startTime, hours = 1 } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    if (!courtId || !startTime) {
        return res.status(400).json({ message: 'Missing required fields: courtId, startTime' });
    }

    if (hours < 1 || hours > 8) {
        return res.status(400).json({ message: 'Hours must be between 1 and 8' });
    }

    try {
        const start = new Date(startTime);

        // Check if all requested hours are available
        const slotsToBook: Array<{ startTime: Date; endTime: Date }> = [];
        for (let i = 0; i < hours; i++) {
            const slotStart = new Date(start);
            slotStart.setHours(start.getHours() + i);

            const slotEnd = new Date(slotStart);
            slotEnd.setHours(slotStart.getHours() + 1);

            // Check if this hour is already booked
            const existingBooking = await prisma.booking.findFirst({
                where: {
                    courtId,
                    slot: {
                        startTime: {
                            gte: slotStart,
                            lt: slotEnd
                        }
                    }
                }
            });

            if (existingBooking) {
                return res.status(409).json({
                    message: `Slot at ${slotStart.toLocaleTimeString()} is already booked`
                });
            }

            slotsToBook.push({
                startTime: slotStart,
                endTime: slotEnd
            });
        }

        // Create all slots and booking in a transaction
        const result = await prisma.$transaction(async (tx) => {
            // Create slots
            const createdSlots = [];
            for (const slotData of slotsToBook) {
                const slot = await tx.slot.create({
                    data: {
                        courtId,
                        startTime: slotData.startTime,
                        endTime: slotData.endTime,
                        isUnavailable: true
                    }
                });
                createdSlots.push(slot);
            }

            // Create bookings for each slot
            const bookings = [];
            for (const slot of createdSlots) {
                const booking = await tx.booking.create({
                    data: {
                        userId,
                        courtId,
                        slotId: slot.id,
                        status: 'CONFIRMED'
                    },
                    include: {
                        court: true,
                        slot: true
                    }
                });
                bookings.push(booking);
            }

            return bookings[0]; // Return first booking as primary
        });

        res.status(201).json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating booking', error });
    }
};

export const getMyBookings = async (req: AuthRequest, res: Response) => {
    const userId = req.user?.userId;

    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
        const bookings = await prisma.booking.findMany({
            where: { userId },
            include: {
                court: true,
                slot: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching bookings', error });
    }
};

export const cancelBooking = async (req: AuthRequest, res: Response) => {
    // TODO: Implement cancellation logic (delete slot & booking)
    const { id } = req.params;
    const userId = req.user?.userId;

    try {
        const booking = await prisma.booking.findUnique({ where: { id: String(id) } });
        if (!booking || booking.userId !== userId) {
            return res.status(403).json({ message: "Not authorized to cancel this booking" });
        }

        await prisma.$transaction([
            prisma.booking.delete({ where: { id: String(id) } }),
            prisma.slot.delete({ where: { id: booking.slotId } })
        ]);

        res.json({ message: "Booking cancelled" });
    } catch (error) {
        res.status(500).json({ message: "Error cancelling booking" });
    }
}
