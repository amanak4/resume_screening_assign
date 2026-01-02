import express from 'express';
import { UploadController } from '../controllers/upload.controller.js';
import { authenticate } from '../../infrastructure/middleware/auth.middleware.js';
import { upload } from '../../infrastructure/external/cloudinary.service.js';

const router = express.Router();
const uploadController = new UploadController();

// All routes require authentication
router.use(authenticate);

router.post('/', upload.single('file'), uploadController.uploadFile.bind(uploadController));

export default router;

