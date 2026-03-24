const express = require('express');
const router = express.Router();
const { getJobRecommendations, saveJob, getSavedJobs, removeSavedJob } = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/recommendations', getJobRecommendations);
router.post('/save', saveJob);
router.get('/saved', getSavedJobs);
router.delete('/save/:jobId', removeSavedJob);

module.exports = router;
