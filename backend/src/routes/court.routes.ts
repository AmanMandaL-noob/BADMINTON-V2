import express from 'express';
import { getCourts, getCourtSlots } from '../controllers/court.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = express.Router();

router.get('/', getCourts);
router.get('/:courtId/slots', getCourtSlots); // Publicly viewable? Yes.

export default router;
