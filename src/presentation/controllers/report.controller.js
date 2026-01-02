import { ReportUseCases } from '../../application/use-cases/report.use-cases.js';
import { UserRepository } from '../../domain/repositories/User.repository.js';
import { successResponse, errorResponse } from '../../shared/utils/response.util.js';

const reportUseCases = new ReportUseCases();
const userRepository = new UserRepository();

export class ReportController {
  async getSummary(req, res) {
    try {
      const user = await userRepository.findById(req.user.userId);
      const recruiterId = user.role === 'admin' ? null : req.user.userId;
      
      const summary = await reportUseCases.getSummary(recruiterId);
      return successResponse(res, 200, 'Summary retrieved successfully', summary);
    } catch (error) {
      return errorResponse(res, 500, error.message);
    }
  }

  async getMonthlyReport(req, res) {
    try {
      const user = await userRepository.findById(req.user.userId);
      const recruiterId = user.role === 'admin' ? null : req.user.userId;
      
      const report = await reportUseCases.getMonthlyReport(recruiterId);
      return successResponse(res, 200, 'Monthly report retrieved successfully', report);
    } catch (error) {
      return errorResponse(res, 500, error.message);
    }
  }

  async getHiringPipeline(req, res) {
    try {
      const user = await userRepository.findById(req.user.userId);
      const recruiterId = user.role === 'admin' ? null : req.user.userId;
      
      const pipeline = await reportUseCases.getHiringPipeline(recruiterId);
      return successResponse(res, 200, 'Hiring pipeline retrieved successfully', pipeline);
    } catch (error) {
      return errorResponse(res, 500, error.message);
    }
  }
}

