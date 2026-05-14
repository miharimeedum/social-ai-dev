const { GoogleGenerativeAI } = require('@google/generative-ai');

exports.generatePostContent = async ({ campaignTitle, targetAudience, marketingGoal }) => {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ 
            model: "gemini-2.5-flash", 
            generationConfig: { responseMimeType: "application/json" } 
        });

        const prompt = `Act as an expert social media copywriter. Generate highly engaging post content based on these details:
        - Campaign: ${campaignTitle}
        - Target Audience: ${targetAudience}
        - Goal: ${marketingGoal}

        Return a JSON object strictly in this format:
        {
            "caption": "A highly engaging, formatted post caption with emojis...",
            "hashtags": ["#tag1", "#tag2", "#tag3"],
            "shortDescription": "A brief 1-2 sentence description of the visual idea to accompany the post",
            "callToAction": "Clear, concise CTA text (e.g., 'Click the link in bio!')"
        }`;

        const result = await model.generateContent(prompt);
        let aiText = result.response.text();
        
        // Defensive JSON extraction
        const startIdx = aiText.indexOf('{');
        const endIdx = aiText.lastIndexOf('}');
        if (startIdx !== -1 && endIdx !== -1) {
            aiText = aiText.substring(startIdx, endIdx + 1);
        }
        
        return { success: true, postContent: JSON.parse(aiText) };
    } catch (error) {
        console.error("Gemini Post Gen Error:", error);
        throw new Error("Failed to generate post content.");
    }
};