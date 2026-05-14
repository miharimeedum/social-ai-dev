const { GoogleGenerativeAI } = require('@google/generative-ai');

exports.analyzeDatabaseInsights = async (pool) => {
    try {
        console.log("1. Fetching data from DB for analysis...");
        
        // FIX: Changed "ORDER BY created_at DESC" to "ORDER BY id DESC"
        const [rows] = await pool.execute(`
            SELECT business_type, target_audience_location, marketing_objective, monthly_budget, preferred_channels 
            FROM businessprofiles 
            ORDER BY id DESC LIMIT 100
        `);

        if (rows.length === 0) {
            return { success: false, message: "No campaign data available to analyze." };
        }

        console.log(`2. Found ${rows.length} campaigns. Sending to Gemini AI...`);

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ 
            model: "gemini-2.5-flash",
            generationConfig: { responseMimeType: "application/json" }
        });

        const prompt = `
        You are an elite Data Analyst and Marketing Strategist. 
        Analyze the following recent campaign data from our system:
        ${JSON.stringify(rows)}

        Based on this data, provide actionable intelligence. Return the output EXACTLY as a JSON object with this structure:
        {
            "dataInsights": ["String", "String"],
            "trends": ["String", "String"],
            "recommendations": {
                "campaignTitles": ["String", "String"],
                "popularKeywords": ["String", "String"],
                "audienceSegments": ["String", "String"],
                "suggestedPlatforms": ["String", "String"],
                "budgetRecommendations": "String"
            }
        }
        `;

        const result = await model.generateContent(prompt);
        let aiText = result.response.text();

        console.log("3. Gemini AI responded successfully!");

        // Defensive parsing
        const startIdx = aiText.indexOf('{');
        const endIdx = aiText.lastIndexOf('}');
        if (startIdx !== -1 && endIdx !== -1) {
            aiText = aiText.substring(startIdx, endIdx + 1);
        }

        return { success: true, data: JSON.parse(aiText) };

    } catch (error) {
        console.error("Database Analysis Error Details:", error);
        throw new Error("Failed to analyze database insights.");
    }
};