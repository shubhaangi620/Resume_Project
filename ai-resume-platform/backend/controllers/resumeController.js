const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const Resume = require('../models/Resume');
const User = require('../models/User');
const { analyzeResume } = require('../services/claudeService');

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `resume-${req.user._id}-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['application/pdf', 'text/plain'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF and TXT files are allowed'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
}).single('resume');

// @desc    Upload and analyze resume
// @route   POST /api/resume/upload
// @access  Private
const uploadResume = async (req, res) => {
  upload(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ error: `Upload error: ${err.message}` });
    }
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    try {
      let resumeText = '';

      // Extract text from PDF or TXT
      if (req.file.mimetype === 'application/pdf') {
        const dataBuffer = fs.readFileSync(req.file.path);
        const pdfData = await pdfParse(dataBuffer);
        resumeText = pdfData.text;
      } else {
        resumeText = fs.readFileSync(req.file.path, 'utf8');
      }

      if (!resumeText || resumeText.trim().length < 50) {
        return res.status(400).json({ error: 'Could not extract text from the uploaded file. Please ensure the PDF is not scanned/image-based.' });
      }

      // Analyze with Claude AI
      console.log('🤖 Analyzing resume with Claude AI...');
      const analysisResult = await analyzeResume(resumeText);

      // Save to database
      const resume = await Resume.create({
        user: req.user._id,
        originalName: req.file.originalname,
        filePath: req.file.path,
        rawText: resumeText.substring(0, 5000), // Store first 5000 chars
        analysis: analysisResult,
        analyzedAt: new Date()
      });

      // Link resume to user
      await User.findByIdAndUpdate(req.user._id, {
        $push: { resumes: resume._id }
      });

      res.status(201).json({
        success: true,
        message: 'Resume analyzed successfully',
        resumeId: resume._id,
        analysis: resume.analysis
      });
    } catch (error) {
      console.error('Resume analysis error:', error);
      // Clean up uploaded file on error
      if (req.file?.path && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      res.status(500).json({
        error: error.message || 'Failed to analyze resume. Please try again.'
      });
    }
  });
};

// @desc    Get user's resumes
// @route   GET /api/resume
// @access  Private
const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .select('-rawText -filePath');

    res.json({ success: true, count: resumes.length, resumes });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch resumes' });
  }
};

// @desc    Get single resume analysis
// @route   GET /api/resume/:id
// @access  Private
const getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user._id
    }).select('-filePath');

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    res.json({ success: true, resume });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch resume' });
  }
};

// @desc    Delete resume
// @route   DELETE /api/resume/:id
// @access  Private
const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    // Delete file from disk
    if (resume.filePath && fs.existsSync(resume.filePath)) {
      fs.unlinkSync(resume.filePath);
    }

    await resume.deleteOne();
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { resumes: resume._id }
    });

    res.json({ success: true, message: 'Resume deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete resume' });
  }
};

module.exports = { uploadResume, getResumes, getResume, deleteResume };
