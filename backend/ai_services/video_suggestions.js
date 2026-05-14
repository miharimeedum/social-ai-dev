const Groq = require('groq-sdk');

exports.getVideoSuggestions = async ({ businessType, targetAudience, objective, concept }) => {
    try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

        const prompt = `Act as an expert video marketing strategist. Generate 3 short video ideas (e.g., Reels, TikToks, Shorts) based on:
        - Business: ${businessType}
        - Audience: ${targetAudience}
        - Goal: ${objective}
        - Campaign Concept: ${concept}

        Return a JSON object strictly in this format:
        {
            "videoIdeas": [
                {
                    "title": "Short catchy title",
                    "hook": "Opening hook for first 3 seconds",
                    "concept": "Scene-by-scene idea or short description",
                    "cta": "Call to action text"
                }
            ]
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

        return { success: true, data: JSON.parse(aiText) };
    } catch (error) {
        console.error("Video Suggestions Error:", error);
        throw new Error("Failed to generate video suggestions.");
    }
};