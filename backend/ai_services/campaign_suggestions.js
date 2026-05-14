const Groq = require('groq-sdk');

exports.suggestCampaign = async (campaignData) => {
    try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        
        const prompt = `Act as an expert marketing copywriter. Based on the following business data, suggest 3 high-converting campaign titles and a short engaging ad copy snippet: ${JSON.stringify(campaignData)}`;
        
        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.3-70b-versatile',
        });

        return { success: true, suggestions: chatCompletion.choices[0].message.content };
    } catch (error) {
        console.error("Meta AI Suggestion Error:", error);
        throw new Error("Failed to generate campaign suggestions.");
    }
};