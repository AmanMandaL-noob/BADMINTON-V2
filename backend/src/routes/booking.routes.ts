import express from 'express';
import { createBooking, getMyBookings, cancelBooking } from '../controllers/booking.controller';
import { supabaseAuth } from '../middlewares/supabaseAuth';

const router = express.Router();

router.post('/', supabaseAuth, createBooking);
router.get('/my', supabaseAuth, getMyBookings);
router.delete('/:id', supabaseAuth, cancelBooking);

export default router;
