const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  filePath: {
    type: String,
    required: true
  },
  rawText: {
    type: String,
    default: ''
  },
  analysis: {
    overallScore: { type: Number, default: 0 },
    techStack: [String],
    experienceLevel: { type: String, enum: ['Fresher', 'Junior', 'Mid-level', 'Senior', 'Lead'], default: 'Fresher' },
    strengths: [String],
    weaknesses: [String],
    missingSkills: [String],
    improvements: [{
      category: String,
      suggestion: String,
      priority: { type: String, enum: ['High', 'Medium', 'Low'] }
    }],
    projectRecommendations: [{
      title: String,
      description: String,
      techStack: [String],
      difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
      impact: String
    }],
    atsScore: { type: Number, default: 0 },
    formattingFeedback: [String],
    keywordDensity: { type: Object, default: {} }
  },
  analyzedAt: {
    type: Date
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Resume', resumeSchema);
