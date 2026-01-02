import { Candidate } from '../entities/Candidate.entity.js';

export class CandidateRepository {
  async create(candidateData) {
    return await Candidate.create(candidateData);
  }

  async findById(id) {
    return await Candidate.findById(id).populate('recruiterId', 'name email');
  }

  async findAll(filters = {}, pagination = {}) {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = pagination;
    const skip = (page - 1) * limit;
    
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const query = Candidate.find(filters)
      .populate('recruiterId', 'name email')
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const [data, total] = await Promise.all([
      query.exec(),
      Candidate.countDocuments(filters)
    ]);

    return {
      data,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  async update(id, updateData) {
    return await Candidate.findByIdAndUpdate(id, updateData, { new: true, runValidators: true })
      .populate('recruiterId', 'name email');
  }

  async delete(id) {
    return await Candidate.findByIdAndDelete(id);
  }

  async findByRecruiter(recruiterId, filters = {}, pagination = {}) {
    return this.findAll({ ...filters, recruiterId }, pagination);
  }

  async getShortlisted(filters = {}, pagination = {}) {
    return this.findAll({ ...filters, status: 'shortlisted' }, pagination);
  }

  async aggregate(pipeline) {
    return await Candidate.aggregate(pipeline);
  }
}

