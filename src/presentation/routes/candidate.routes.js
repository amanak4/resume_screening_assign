import express from 'express';
import { CandidateController } from '../controllers/candidate.controller.js';
import { authenticate } from '../../infrastructure/middleware/auth.middleware.js';
import { upload } from '../../infrastructure/external/cloudinary.service.js';

const router = express.Router();
const candidateController = new CandidateController();

// All routes require authentication
router.use(authenticate);

router.post('/', candidateController.createCandidate.bind(candidateController));
router.get('/', candidateController.getCandidates.bind(candidateController));
router.get('/:id', candidateController.getCandidateById.bind(candidateController));
router.put('/:id', candidateController.updateCandidate.bind(candidateController));
router.delete('/:id', candidateController.deleteCandidate.bind(candidateController));
router.post('/:id/resume', upload.single('resume'), candidateController.uploadResume.bind(candidateController));

export default router;

