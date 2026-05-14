const express = require('express');
const router = express.Router();
const aiController = require('../controllers/ai_controller');

router.post('/suggest', aiController.getSuggestions);
router.post('/analyze-ads', aiController.analyzeAdTrends);
router.get('/analytics', aiController.getDatabaseAnalytics);
router.get('/database-insights', aiController.getDatabaseInsights);

router.post('/suggest-competitors', aiController.autoSuggestCompetitors);

module.exports = router;