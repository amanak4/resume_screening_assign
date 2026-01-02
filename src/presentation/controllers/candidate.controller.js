import { CandidateUseCases } from '../../application/use-cases/candidate.use-cases.js';
import { ScreeningUseCases } from '../../application/use-cases/screening.use-cases.js';
import { CloudinaryService } from '../../infrastructure/external/cloudinary.service.js';
import { successResponse, errorResponse } from '../../shared/utils/response.util.js';

const candidateUseCases = new CandidateUseCases();
const screeningUseCases = new ScreeningUseCases();

export class CandidateController {
  async createCandidate(req, res) {
    try {
      const candidateData = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        phone: req.body.phone,
        skills: req.body.skills || [],
        experience: req.body.experience || 0,
        currentPosition: req.body.currentPosition
      };

      const candidate = await candidateUseCases.createCandidate(
        candidateData,
        req.user.userId
      );

      // Auto-calculate initial score
      const calculatedScore = screeningUseCases.calculateScore(candidate);
      await candidateUseCases.updateCandidate(candidate._id, { score: calculatedScore });

      const updatedCandidate = await candidateUseCases.getCandidateById(candidate._id);

      return successResponse(res, 201, 'Candidate created successfully', updatedCandidate);
    } catch (error) {
      return errorResponse(res, 400, error.message);
    }
  }

  async getCandidates(req, res) {
    try {
      const filters = candidateUseCases.buildFilters(req.query);
      const pagination = candidateUseCases.buildPagination(req.query);

      // Filter by recruiter if not admin
      if (req.user.role !== 'admin') {
        filters.recruiterId = req.user.userId;
      }

      const result = await candidateUseCases.getAllCandidates(filters, pagination);
      return successResponse(res, 200, 'Candidates retrieved successfully', result);
    } catch (error) {
      return errorResponse(res, 500, error.message);
    }
  }

  async getCandidateById(req, res) {
    try {
      const candidate = await candidateUseCases.getCandidateById(req.params.id);

      // Check if user has access (own candidate or admin)
      const recruiterId = candidate.recruiterId._id ? candidate.recruiterId._id.toString() : candidate.recruiterId.toString();
      if (req.user.role !== 'admin' && recruiterId !== req.user.userId.toString()) {
        return errorResponse(res, 403, 'Access denied');
      }

      return successResponse(res, 200, 'Candidate retrieved successfully', candidate);
    } catch (error) {
      return errorResponse(res, 404, error.message);
    }
  }

  async updateCandidate(req, res) {
    try {
      const candidate = await candidateUseCases.getCandidateById(req.params.id);

      // Check if user has access
      const recruiterId = candidate.recruiterId._id ? candidate.recruiterId._id.toString() : candidate.recruiterId.toString();
      if (req.user.role !== 'admin' && recruiterId !== req.user.userId.toString()) {
        return errorResponse(res, 403, 'Access denied');
      }

      const updateData = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        phone: req.body.phone,
        skills: req.body.skills,
        experience: req.body.experience,
        currentPosition: req.body.currentPosition,
        status: req.body.status
      };

      // Remove undefined fields
      Object.keys(updateData).forEach(key => 
        updateData[key] === undefined && delete updateData[key]
      );

      const updated = await candidateUseCases.updateCandidate(req.params.id, updateData);
      return successResponse(res, 200, 'Candidate updated successfully', updated);
    } catch (error) {
      return errorResponse(res, 400, error.message);
    }
  }

  async deleteCandidate(req, res) {
    try {
      const candidate = await candidateUseCases.getCandidateById(req.params.id);

      // Check if user has access
      const recruiterId = candidate.recruiterId._id ? candidate.recruiterId._id.toString() : candidate.recruiterId.toString();
      if (req.user.role !== 'admin' && recruiterId !== req.user.userId.toString()) {
        return errorResponse(res, 403, 'Access denied');
      }

      // Delete resume from Cloudinary if exists
      if (candidate.resumePublicId) {
        await CloudinaryService.deleteFile(candidate.resumePublicId);
      }

      await candidateUseCases.deleteCandidate(req.params.id);
      return successResponse(res, 200, 'Candidate deleted successfully');
    } catch (error) {
      return errorResponse(res, 400, error.message);
    }
  }

  async uploadResume(req, res) {
    try {
      if (!req.file) {
        return errorResponse(res, 400, 'No file uploaded');
      }

      const candidate = await candidateUseCases.getCandidateById(req.params.id);

      // Check if user has access
      const recruiterId = candidate.recruiterId._id ? candidate.recruiterId._id.toString() : candidate.recruiterId.toString();
      if (req.user.role !== 'admin' && recruiterId !== req.user.userId.toString()) {
        return errorResponse(res, 403, 'Access denied');
      }

      // Delete old resume if exists
      if (candidate.resumePublicId) {
        await CloudinaryService.deleteFile(candidate.resumePublicId);
      }

      // Upload new resume
      const uploadResult = await CloudinaryService.uploadFile(req.file);
      
      // Update candidate with resume URL
      const updated = await candidateUseCases.updateResume(
        req.params.id,
        uploadResult.url,
        uploadResult.publicId
      );

      // Recalculate score with resume
      const calculatedScore = screeningUseCases.calculateScore(updated);
      await candidateUseCases.updateCandidate(updated._id, { score: calculatedScore });

      const finalCandidate = await candidateUseCases.getCandidateById(req.params.id);

      return successResponse(res, 200, 'Resume uploaded successfully', finalCandidate);
    } catch (error) {
      return errorResponse(res, 400, error.message);
    }
  }
}

