import { CandidateRepository } from '../../domain/repositories/Candidate.repository.js';

const candidateRepository = new CandidateRepository();

export class ScreeningUseCases {
  async scoreCandidate(candidateId, scoreData) {
    const { score, assessmentNotes } = scoreData;

    if (score < 0 || score > 100) {
      throw new Error('Score must be between 0 and 100');
    }

    const candidate = await candidateRepository.findById(candidateId);
    if (!candidate) {
      throw new Error('Candidate not found');
    }

    // Update score and notes
    const updateData = {
      score: parseInt(score),
      assessmentNotes: assessmentNotes || candidate.assessmentNotes
    };

    // Auto-update status based on score
    if (score >= 70 && candidate.status === 'applied') {
      updateData.status = 'screening';
    }

    return await candidateRepository.update(candidateId, updateData);
  }

  async getShortlisted(filters, pagination) {
    return await candidateRepository.getShortlisted(filters, pagination);
  }

  async shortlistCandidate(candidateId) {
    const candidate = await candidateRepository.findById(candidateId);
    if (!candidate) {
      throw new Error('Candidate not found');
    }

    return await candidateRepository.update(candidateId, {
      status: 'shortlisted',
      shortlistedAt: new Date()
    });
  }

  calculateScore(candidate) {
    // Simple scoring algorithm based on experience and skills
    let score = 0;

    // Experience scoring (max 40 points)
    if (candidate.experience >= 5) score += 40;
    else if (candidate.experience >= 3) score += 30;
    else if (candidate.experience >= 1) score += 20;
    else score += 10;

    // Skills scoring (max 40 points)
    const skillCount = candidate.skills?.length || 0;
    if (skillCount >= 5) score += 40;
    else if (skillCount >= 3) score += 30;
    else if (skillCount >= 2) score += 20;
    else if (skillCount >= 1) score += 10;

    // Resume presence (20 points)
    if (candidate.resumeUrl) score += 20;

    return Math.min(score, 100);
  }
}

