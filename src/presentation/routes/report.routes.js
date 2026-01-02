import express from 'express';
import { ReportController } from '../controllers/report.controller.js';
import { authenticate } from '../../infrastructure/middleware/auth.middleware.js';

const router = express.Router();
const reportController = new ReportController();

// All routes require authentication
router.use(authenticate);

router.get('/summary', reportController.getSummary.bind(reportController));
router.get('/monthly', reportController.getMonthlyReport.bind(reportController));
router.get('/hiring-pipeline', reportController.getHiringPipeline.bind(reportController));

export default router;

