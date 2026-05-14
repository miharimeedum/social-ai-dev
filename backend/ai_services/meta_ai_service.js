const Groq = require('groq-sdk');

exports.generatePostContent = async ({ campaignTitle, targetAudience, marketingGoal }) => {
    try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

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

        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.3-70b-versatile',
            response_format: { type: 'json_object' }
        });

        let aiText = chatCompletion.choices[0].message.content;
        
        const startIdx = aiText.indexOf('{');
        const endIdx = aiText.lastIndexOf('}');
        if (startIdx !== -1 && endIdx !== -1) {
            aiText = aiText.substring(startIdx, endIdx + 1);
        }
        
        return { success: true, postContent: JSON.parse(aiText) };
    } catch (error) {
        console.error("Meta AI Post Gen Error:", error);
        throw new Error("Failed to generate post content.");
    }
};