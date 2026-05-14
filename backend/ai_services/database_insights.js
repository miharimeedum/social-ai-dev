const Groq = require('groq-sdk');

exports.analyzeDatabaseInsights = async (pool) => {
    try {
        console.log("1. Fetching data from DB for analysis...");
        
        const [rows] = await pool.execute(`
            SELECT business_type, target_audience_location, marketing_objective, monthly_budget, preferred_channels 
            FROM businessprofiles 
            ORDER BY id DESC LIMIT 100
        `);

        if (rows.length === 0) {
            return { success: false, message: "No campaign data available to analyze." };
        }

        console.log(`2. Found ${rows.length} campaigns. Sending to Meta AI via Groq...`);

        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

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

        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.3-70b-versatile',
            response_format: { type: 'json_object' }
        });

        let aiText = chatCompletion.choices[0].message.content;
        console.log("3. Meta AI responded successfully!");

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