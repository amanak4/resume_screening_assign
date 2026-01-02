import mongoose from 'mongoose';

const candidateSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  phone: {
    type: String,
    trim: true
  },
  skills: [{
    type: String,
    trim: true
  }],
  experience: {
    type: Number,
    default: 0,
    min: 0
  },
  currentPosition: {
    type: String,
    trim: true
  },
  resumeUrl: {
    type: String
  },
  resumePublicId: {
    type: String
  },
  status: {
    type: String,
    enum: ['applied', 'screening', 'shortlisted', 'interview', 'rejected', 'hired'],
    default: 'applied'
  },
  score: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  assessmentNotes: {
    type: String,
    trim: true
  },
  recruiterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  appliedAt: {
    type: Date,
    default: Date.now
  },
  shortlistedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Indexes for better query performance
candidateSchema.index({ email: 1 });
candidateSchema.index({ status: 1 });
candidateSchema.index({ recruiterId: 1 });
candidateSchema.index({ score: -1 });
candidateSchema.index({ skills: 1 });

// Virtual for full name
candidateSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

export const Candidate = mongoose.model('Candidate', candidateSchema);

