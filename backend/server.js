require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const path = require('path');

const { generateMarketingStrategy } = require('./services/meta_ai_service'); 

// Importing modular routes and services
const aiRoutes = require('./routes/ai_routes');
const currencyService = require('./services/currency_service');

// Importing AI services
const pexelsService = require('./ai_services/pexels_service'); 
const metaAiService = require('./ai_services/meta_ai_service'); // Renamed from gemini_service
const creativePostGenerator = require('./ai_services/creative_post_generator');
const pexelsStockVideoService = require('./ai_services/pexels_video_service');
const videoSuggestionsService = require('./ai_services/video_suggestions'); 

const app = express();
app.use(cors());

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MySQL Connection Pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'marketingsystem',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

app.locals.dbPool = pool;
app.use('/api/ai', aiRoutes);

// ==========================================
// --- NEW AI VIDEO WORKSPACE ENDPOINTS ---
// ==========================================

app.post('/api/ai-video/scripts', async (req, res) => {
    try {
        const { userId, title, content } = req.body;
        const [result] = await pool.execute(
            'INSERT INTO ai_video_scripts (user_id, title, content) VALUES (?, ?, ?)',
            [userId, title, JSON.stringify(content)]
        );
        res.json({ success: true, id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/ai-video/assets', async (req, res) => {
    try {
        const { userId, pexelsUrl, previewUrl, description } = req.body;
        const [result] = await pool.execute(
            'INSERT INTO ai_video_assets (user_id, pexels_url, preview_url, description) VALUES (?, ?, ?, ?)',
            [userId, pexelsUrl, previewUrl, description || 'Stock Video']
        );
        res.json({ success: true, id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/ai-video/workspace/:userId', async (req, res) => {
    try {
        const [scripts] = await pool.execute('SELECT * FROM ai_video_scripts WHERE user_id = ? ORDER BY created_at DESC', [req.params.userId]);
        const [assets] = await pool.execute('SELECT * FROM ai_video_assets WHERE user_id = ? ORDER BY created_at DESC', [req.params.userId]);
        res.json({ success: true, scripts, assets });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// --- AI VIDEO SUGGESTIONS ENDPOINT ---
// ==========================================
app.post('/api/ai/video-suggestions', async (req, res) => {
    try {
        const data = await videoSuggestionsService.getVideoSuggestions(req.body);
        res.json(data);
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    }
});

// ==========================================
// --- EXISTING MEDIA & AI POST ENDPOINTS ---
// ==========================================
app.get('/api/videos/pexels-search', async (req, res) => {
    try {
        const data = await pexelsStockVideoService.searchStockVideos(req.query.query);
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/media/search-images', async (req, res) => {
    try {
        const data = await pexelsService.searchImages(req.query.query);
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/ai/generate-creative-post', async (req, res) => {
    try {
        const data = await creativePostGenerator.generateCreativePost(req.body);
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/ai/generate-post', async (req, res) => {
    try {
        const data = await metaAiService.generatePostContent(req.body);
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// --- CORE AI STRATEGY ROUTE ---
// ==========================================
app.post(['/api/generate-recommendation', '/api/ai/generate-campaign'], async (req, res) => {
    try {
        const { userId, businessType, businessDescription, uniqueSellingPoint, ageMin, ageMax, audienceLocation, objective, budget, channels } = req.body;
        const aiRecommendations = await generateMarketingStrategy(req.body);

        const [profileResult] = await pool.execute(
            `INSERT INTO BusinessProfiles 
            (user_id, business_type, description, unique_selling_point, age_min, age_max, target_audience_location, marketing_objective, monthly_budget, preferred_channels) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [userId, businessType || "Not Specified", businessDescription || "", uniqueSellingPoint || null, ageMin || 0, ageMax || 0, audienceLocation || "", objective || "", budget || 0, channels || ""]
        );

        await pool.execute(
            `INSERT INTO Recommendations (profile_id, ai_generated_content, ai_budget_allocation) VALUES (?, ?, ?)`,
            [profileResult.insertId, JSON.stringify(aiRecommendations), JSON.stringify(aiRecommendations.budgetAllocation)]
        );

        res.json({ success: true, data: aiRecommendations });
    } catch (error) {
        if (error.message === "RATE_LIMIT") return res.status(429).json({ error: 'AI Engine is busy right now. Please try again.' });
        res.status(500).json({ error: 'Failed to process and save strategy.' });
    }
});

// ==========================================
// --- UTILITY & USER ROUTES ---
// ==========================================
app.get('/api/pricing/convert', async (req, res) => {
    try {
        const result = await currencyService.convertCurrency(pool, req.query.currency);
        res.json(result);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const [existing] = await pool.execute('SELECT * FROM Users WHERE email = ?', [email]);
        if (existing.length > 0) return res.status(400).json({ error: "Email already registered." });

        const [result] = await pool.execute('INSERT INTO Users (username, email, password) VALUES (?, ?, ?)', [username, email, password]);
        res.json({ success: true, user: { id: result.insertId, username, email } });
    } catch (err) { res.status(500).json({ error: "Registration failed." }); }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const [users] = await pool.execute('SELECT id, username, email FROM Users WHERE email = ? AND password = ?', [email, password]);
        if (users.length === 0) return res.status(401).json({ error: "Invalid credentials." });
        res.json({ success: true, user: users[0] });
    } catch (err) { res.status(500).json({ error: "Login failed." }); }
});

app.get('/api/history/:userId', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT b.id as profile_id, b.business_type, b.marketing_objective, b.monthly_budget, b.preferred_channels, r.ai_generated_content, r.ai_budget_allocation, r.created_at
            FROM BusinessProfiles b JOIN Recommendations r ON b.id = r.profile_id
            WHERE b.user_id = ? ORDER BY r.created_at DESC
        `, [req.params.userId]);
        res.json({ success: true, history: rows });
    } catch (error) { res.status(500).json({ error: 'Failed to fetch history.' }); }
});

app.delete('/api/history/:profileId', async (req, res) => {
    try {
        await pool.execute('DELETE FROM Recommendations WHERE profile_id = ?', [req.params.profileId]);
        await pool.execute('DELETE FROM BusinessProfiles WHERE id = ?', [req.params.profileId]);
        res.json({ success: true });
    } catch (error) { res.status(500).json({ error: 'Failed to delete campaign.' }); }
});

app.get('/api/performance/:profileId', async (req, res) => {
    try {
        const data = [];
        let currentClicks = Math.floor(Math.random() * 50) + 20;
        let currentImpressions = currentClicks * (Math.floor(Math.random() * 15) + 10);
        let currentSpend = Math.floor(Math.random() * 200) + 50;

        for (let i = 6; i >= 0; i--) {
            const d = new Date(); d.setDate(d.getDate() - i);
            data.push({
                date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                clicks: Math.max(0, currentClicks),
                impressions: Math.max(0, currentImpressions),
                spend: Math.max(0, currentSpend)
            });
            currentClicks += Math.floor(Math.random() * 40) - 10;
            currentImpressions += Math.floor(Math.random() * 800) - 200;
            currentSpend += Math.floor(Math.random() * 80) - 20;
        }
        res.json({ success: true, data });
    } catch (error) { res.status(500).json({ error: 'Failed to fetch performance data.' }); }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(`Backend running on http://localhost:${PORT}`);
    console.log(`========================================`);
});