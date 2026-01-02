import { ScreeningUseCases } from '../../application/use-cases/screening.use-cases.js';
import { CandidateUseCases } from '../../application/use-cases/candidate.use-cases.js';
import { successResponse, errorResponse } from '../../shared/utils/response.util.js';

const screeningUseCases = new ScreeningUseCases();
const candidateUseCases = new CandidateUseCases();

export class ScreeningController {
  async scoreCandidate(req, res) {
    try {
      const { score, assessmentNotes } = req.body;

      if (!score && score !== 0) {
        return errorResponse(res, 400, 'Score is required');
      }

      const candidate = await candidateUseCases.getCandidateById(req.params.candidateId);

      // Check if user has access
      const recruiterId = candidate.recruiterId._id ? candidate.recruiterId._id.toString() : candidate.recruiterId.toString();
      if (req.user.role !== 'admin' && recruiterId !== req.user.userId.toString()) {
        return errorResponse(res, 403, 'Access denied');
      }

      const updated = await screeningUseCases.scoreCandidate(req.params.candidateId, {
        score,
        assessmentNotes
      });

      return successResponse(res, 200, 'Candidate scored successfully', updated);
    } catch (error) {
      return errorResponse(res, 400, error.message);
    }
  }

  async getShortlisted(req, res) {
    try {
      const filters = candidateUseCases.buildFilters(req.query);
      const pagination = candidateUseCases.buildPagination(req.query);

      // Filter by recruiter if not admin
      if (req.user.role !== 'admin') {
        filters.recruiterId = req.user.userId;
      }

      const result = await screeningUseCases.getShortlisted(filters, pagination);
      return successResponse(res, 200, 'Shortlisted candidates retrieved successfully', result);
    } catch (error) {
      return errorResponse(res, 500, error.message);
    }
  }

  async shortlistCandidate(req, res) {
    try {
      const candidate = await candidateUseCases.getCandidateById(req.params.candidateId);

      // Check if user has access
      const recruiterId = candidate.recruiterId._id ? candidate.recruiterId._id.toString() : candidate.recruiterId.toString();
      if (req.user.role !== 'admin' && recruiterId !== req.user.userId.toString()) {
        return errorResponse(res, 403, 'Access denied');
      }

      const updated = await screeningUseCases.shortlistCandidate(req.params.candidateId);
      return successResponse(res, 200, 'Candidate shortlisted successfully', updated);
    } catch (error) {
      return errorResponse(res, 400, error.message);
    }
  }
}

