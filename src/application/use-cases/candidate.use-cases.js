import { CandidateRepository } from '../../domain/repositories/Candidate.repository.js';

const candidateRepository = new CandidateRepository();

export class CandidateUseCases {
  async createCandidate(candidateData, recruiterId) {
    return await candidateRepository.create({
      ...candidateData,
      recruiterId
    });
  }

  async getCandidateById(id) {
    const candidate = await candidateRepository.findById(id);
    if (!candidate) {
      throw new Error('Candidate not found');
    }
    return candidate;
  }

  async getAllCandidates(filters, pagination) {
    return await candidateRepository.findAll(filters, pagination);
  }

  async updateCandidate(id, updateData) {
    const candidate = await candidateRepository.findById(id);
    if (!candidate) {
      throw new Error('Candidate not found');
    }
    return await candidateRepository.update(id, updateData);
  }

  async deleteCandidate(id) {
    const candidate = await candidateRepository.findById(id);
    if (!candidate) {
      throw new Error('Candidate not found');
    }
    return await candidateRepository.delete(id);
  }

  async updateResume(id, resumeUrl, resumePublicId) {
    return await candidateRepository.update(id, {
      resumeUrl,
      resumePublicId
    });
  }

  buildFilters(query) {
    const filters = {};

    // Search filter (name, email, skills)
    if (query.search) {
      filters.$or = [
        { firstName: { $regex: query.search, $options: 'i' } },
        { lastName: { $regex: query.search, $options: 'i' } },
        { email: { $regex: query.search, $options: 'i' } },
        { skills: { $in: [new RegExp(query.search, 'i')] } }
      ];
    }

    // Status filter
    if (query.status) {
      filters.status = query.status;
    }

    // Skills filter
    if (query.skills) {
      const skillsArray = Array.isArray(query.skills) ? query.skills : [query.skills];
      filters.skills = { $in: skillsArray };
    }

    // Experience filter
    if (query.minExperience) {
      filters.experience = { $gte: parseInt(query.minExperience) };
    }

    // Score filter
    if (query.minScore) {
      filters.score = { $gte: parseInt(query.minScore) };
    }

    return filters;
  }

  buildPagination(query) {
    return {
      page: parseInt(query.page) || 1,
      limit: parseInt(query.limit) || 10,
      sortBy: query.sortBy || 'createdAt',
      sortOrder: query.sortOrder || 'desc'
    };
  }
}

