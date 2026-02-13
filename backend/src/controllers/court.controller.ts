import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get all courts
export const getCourts = async (req: Request, res: Response) => {
    try {
        const courts = await prisma.court.findMany();
        // If no courts exist, seed some data for demo purposes
        if (courts.length === 0) {
            await prisma.court.createMany({
                data: [
                    { name: "Thunder Dome", location: "Central Arena", price: 25 },
                    { name: "Lightning Court", location: "East Wing", price: 20 },
                    { name: "Smash Zone", location: "West Wing", price: 30 },
                ]
            });
            const seededCourts = await prisma.court.findMany();
            return res.json(seededCourts);
        }
        res.json(courts);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching courts', error });
    }
};

// Get slots for a specific court and date
// For MVP, we'll generate static slots for today/tomorrow and check availability
export const getCourtSlots = async (req: Request, res: Response) => {
    const { courtId } = req.params;
    const { date } = req.query; // YYYY-MM-DD

    try {
        // Fetch court details to determine timing
        const court = await prisma.court.findUnique({
            where: { id: String(courtId) }
        });

        if (!court) {
            return res.status(404).json({ message: 'Court not found' });
        }

        // Determine operating hours based on court name/type
        let startHour = 8;
        let endHour = 22; // Default: 8 AM to 10 PM for badminton

        // Table Tennis has different hours: 9 AM to 12 AM (midnight)
        if (court.name.toLowerCase().includes('table tennis')) {
            startHour = 9;
            endHour = 24; // 12 AM (midnight)
        }

        const slots = [];

        const queryDate = date ? new Date(date as string) : new Date();
        queryDate.setHours(0, 0, 0, 0);

        // 2. Fetch existing bookings for this court on this date
        const bookings = await prisma.booking.findMany({
            where: {
                courtId: String(courtId),
            },
            include: { slot: true }
        });

        // 3. Generate slots
        for (let i = startHour; i < endHour; i++) {
            const startTime = new Date(queryDate);
            startTime.setHours(i, 0, 0, 0);

            const endTime = new Date(queryDate);
            endTime.setHours(i + 1, 0, 0, 0);

            // Check if booked
            const isBooked = bookings.some(b => {
                const bStart = new Date(b.slot.startTime);
                return bStart.getHours() === i && bStart.getDate() === queryDate.getDate();
            });

            slots.push({
                startTime: startTime.toISOString(),
                endTime: endTime.toISOString(),
                isAvailable: !isBooked
            });
        }

        res.json(slots);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching slots', error });
    }
};
