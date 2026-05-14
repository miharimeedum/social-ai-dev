// ai_services/competitor_suggestions.js
const Groq = require('groq-sdk');

exports.suggestCompetitors = async ({ businessType, city, country }) => {
    try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

        const prompt = `Act as an expert local market analyst. Identify 4 realistic competitors (both direct and indirect) for a '${businessType}' operating in ${city}, ${country}. 
        
        Return a JSON object strictly in this format:
        {
            "competitors": ["Competitor Name 1 (Direct)", "Competitor Name 2 (Indirect)", "etc..."]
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

        const parsedData = JSON.parse(aiText);
        // Convert the array into a comma-separated string for your textarea
        return { success: true, competitorsString: parsedData.competitors.join(', ') };

    } catch (error) {
        console.error("Competitor Suggestion Error:", error);
        throw new Error("Failed to auto-detect competitors.");
    }
};