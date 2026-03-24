const Resume = require('../models/Resume');
const User = require('../models/User');
const { fetchJobs } = require('../services/jobScraperService');

// @desc    Get job recommendations based on latest resume
// @route   GET /api/jobs/recommendations
// @access  Private
const getJobRecommendations = async (req, res) => {
  try {
    const { resumeId } = req.query;

    let resume;
    if (resumeId) {
      resume = await Resume.findOne({ _id: resumeId, user: req.user._id });
    } else {
      // Get the latest resume
      resume = await Resume.findOne({ user: req.user._id }).sort({ createdAt: -1 });
    }

    if (!resume) {
      return res.status(404).json({ error: 'No resume found. Please upload your resume first.' });
    }

    const techStack = resume.analysis?.techStack || [];
    const experienceLevel = resume.analysis?.experienceLevel || 'Junior';

    console.log(`🔍 Fetching jobs for tech stack: ${techStack.join(', ')}`);

    const jobs = await fetchJobs(techStack, experienceLevel, 'India');

    res.json({
      success: true,
      count: jobs.length,
      techStack,
      experienceLevel,
      jobs
    });
  } catch (error) {
    console.error('Job fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch job recommendations' });
  }
};

// @desc    Save a job
// @route   POST /api/jobs/save
// @access  Private
const saveJob = async (req, res) => {
  try {
    const { jobId, title, company, location } = req.body;

    const user = await User.findById(req.user._id);
    const alreadySaved = user.savedJobs.some(j => j.jobId === jobId);

    if (alreadySaved) {
      return res.status(400).json({ error: 'Job already saved' });
    }

    await User.findByIdAndUpdate(req.user._id, {
      $push: { savedJobs: { jobId, title, company, location } }
    });

    res.json({ success: true, message: 'Job saved successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save job' });
  }
};

// @desc    Get saved jobs
// @route   GET /api/jobs/saved
// @access  Private
const getSavedJobs = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ success: true, savedJobs: user.savedJobs });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch saved jobs' });
  }
};

// @desc    Remove saved job
// @route   DELETE /api/jobs/save/:jobId
// @access  Private
const removeSavedJob = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { savedJobs: { jobId: req.params.jobId } }
    });
    res.json({ success: true, message: 'Job removed from saved' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove saved job' });
  }
};

module.exports = { getJobRecommendations, saveJob, getSavedJobs, removeSavedJob };
