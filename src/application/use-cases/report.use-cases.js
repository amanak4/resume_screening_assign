import { CandidateRepository } from '../../domain/repositories/Candidate.repository.js';

const candidateRepository = new CandidateRepository();

export class ReportUseCases {
  async getSummary(recruiterId = null) {
    const matchStage = recruiterId ? { recruiterId: recruiterId } : {};

    const pipeline = [
      { $match: matchStage },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          avgScore: { $avg: '$score' }
        }
      }
    ];

    const statusCounts = await candidateRepository.aggregate(pipeline);

    const totalCandidates = await candidateRepository.aggregate([
      { $match: matchStage },
      { $count: 'total' }
    ]);

    const avgScore = await candidateRepository.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          avgScore: { $avg: '$score' }
        }
      }
    ]);

    const summary = {
      total: totalCandidates[0]?.total || 0,
      byStatus: {},
      averageScore: avgScore[0]?.avgScore || 0
    };

    statusCounts.forEach(item => {
      summary.byStatus[item._id] = {
        count: item.count,
        avgScore: item.avgScore || 0
      };
    });

    return summary;
  }

  async getMonthlyReport(recruiterId = null) {
    const matchStage = recruiterId ? { recruiterId: recruiterId } : {};

    const pipeline = [
      { $match: matchStage },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 },
          shortlisted: {
            $sum: { $cond: [{ $eq: ['$status', 'shortlisted'] }, 1, 0] }
          },
          hired: {
            $sum: { $cond: [{ $eq: ['$status', 'hired'] }, 1, 0] }
          },
          avgScore: { $avg: '$score' }
        }
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 }
    ];

    return await candidateRepository.aggregate(pipeline);
  }

  async getHiringPipeline(recruiterId = null) {
    const matchStage = recruiterId ? { recruiterId: recruiterId } : {};

    const pipeline = [
      { $match: matchStage },
      {
        $group: {
          _id: '$status',
          candidates: {
            $push: {
              id: '$_id',
              name: { $concat: ['$firstName', ' ', '$lastName'] },
              email: '$email',
              score: '$score',
              experience: '$experience',
              skills: '$skills'
            }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ];

    const results = await candidateRepository.aggregate(pipeline);

    const pipelineData = {
      applied: { count: 0, candidates: [] },
      screening: { count: 0, candidates: [] },
      shortlisted: { count: 0, candidates: [] },
      interview: { count: 0, candidates: [] },
      rejected: { count: 0, candidates: [] },
      hired: { count: 0, candidates: [] }
    };

    results.forEach(item => {
      if (pipelineData[item._id]) {
        pipelineData[item._id] = {
          count: item.count,
          candidates: item.candidates
        };
      }
    });

    return pipelineData;
  }
}

