import express from 'express';
import { ScreeningController } from '../controllers/screening.controller.js';
import { authenticate } from '../../infrastructure/middleware/auth.middleware.js';

const router = express.Router();
const screeningController = new ScreeningController();

// All routes require authentication
router.use(authenticate);

router.post('/:candidateId/score', screeningController.scoreCandidate.bind(screeningController));
router.get('/shortlist', screeningController.getShortlisted.bind(screeningController));
router.post('/:candidateId/shortlist', screeningController.shortlistCandidate.bind(screeningController));

export default router;

