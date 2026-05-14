const campaignService = require('../ai_services/campaign_suggestions');
const adAnalysisService = require('../ai_services/ad_analysis');
const databaseAnalyzer = require('../ai_services/database_insights');

exports.getSuggestions = async (req, res) => {
    try {
        const data = await campaignService.suggestCampaign(req.body);
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.analyzeAdTrends = async (req, res) => {
    try {
        const { keyword } = req.body;
        const data = await adAnalysisService.analyzeAds(keyword);
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getDatabaseAnalytics = async (req, res) => {
    try {
        const pool = req.app.locals.dbPool;
        const [trends] = await pool.execute(`
            SELECT business_type, COUNT(*) as campaign_count, AVG(monthly_budget) as avg_budget 
            FROM businessprofiles 
            GROUP BY business_type 
            ORDER BY campaign_count DESC LIMIT 5
        `);
        res.json({ success: true, data: trends });
    } catch (err) {
        console.error("DB Analytics Error:", err.message);
        res.status(500).json({ error: "Failed to fetch database analytics." });
    }
};

exports.getDatabaseInsights = async (req, res) => {
    try {
        const pool = req.app.locals.dbPool;
        const data = await databaseAnalyzer.analyzeDatabaseInsights(pool);
        res.json(data);
    } catch (err) {
        console.error("Controller Error:", err.message);
        res.status(500).json({ error: err.message });
    }
};

const competitorService = require('../ai_services/competitor_suggestions');

exports.autoSuggestCompetitors = async (req, res) => {
    try {
        const data = await competitorService.suggestCompetitors(req.body);
        res.json(data);
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    }
};