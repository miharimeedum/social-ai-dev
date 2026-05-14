const Groq = require('groq-sdk');

exports.analyzeAds = async (keyword) => {
    try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        
        const prompt = `Act as an expert analyzing the Google Ads Transparency Library. Provide a brief analysis on current market trends for the keyword: '${keyword}'. Return a summary of effective ad styles, top-performing Call-To-Action (CTA) phrases, and visual aesthetic trends for this niche.`;
        
        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.3-70b-versatile',
        });

        return { success: true, adAnalysis: chatCompletion.choices[0].message.content };
    } catch (error) {
        console.error("Ad Analysis Error:", error);
        throw new Error("Failed to analyze ad trends.");
    }
};