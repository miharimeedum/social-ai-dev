const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateMarketingStrategy = async (businessData) => {
    const { 
        businessType, businessDescription, ageMin, ageMax, 
        country, province, city, currency, objective, budget, channels 
    } = businessData;

    const systemInstruction = `You are an elite Digital Marketing Strategist. Analyze current Google Ads and Meta Ads trends with HIGH ACCURACY and SPECIFICITY. Provide highly precise, realistic, and data-backed recommendations tailored exactly to the given industry and location. Return pure numbers (no commas or strings) for all monetary and metric values to ensure charts render correctly. Use the specified currency (${currency}).`;

    const prompt = `
    ${systemInstruction}
    
    Analyze the following SME profile with extreme accuracy:
    - Business Type: ${businessType}
    - Detailed Description: ${businessDescription}
    - Target Audience: Ages ${ageMin} to ${ageMax}
    - Target Location: ${city}, ${province}, ${country}
    - Marketing Objective: ${objective}
    - Monthly Budget: ${budget} ${currency}
    - Preferred Channels: ${channels}

    Generate a complete, highly accurate digital marketing strategy. 
    
    CRITICAL REQUIREMENT: Your 'contentRecommendations' array MUST include:
    1. Suggested VIDEOS for Instagram (Reels), TikTok, and YouTube.
    2. Suggested POSTS (Images/Carousels) for Facebook and Instagram.
    3. Every recommendation MUST include a 'suggestedLink' (a relevant URL to a real-world example, stock photo, or TikTok/YouTube search link for inspiration).

    Return the output EXACTLY as a raw JSON object matching the structure below. Do not use markdown.

    {
      "refinedAudience": {
        "demographics": "String (Highly specific)",
        "psychographics": "String (Highly specific)",
        "suggestedAudienceSize": "String (e.g., '150,000 - 300,000 people')"
      },
      "mediaStrategy": {
        "organicRecommendation": "String",
        "paidRecommendation": "String",
        "topEngagementMedia": "String"
      },
      "creativeDirection": {
        "colorPalette": ["Hex1", "Hex2", "Hex3"],
        "typography": "String",
        "visualStyle": "String"
      },
      "contentRecommendations": [
        {
          "platform": "String (e.g., 'TikTok', 'YouTube', 'Facebook', 'Instagram')",
          "format": "String (MUST be either 'Video' or 'Image')",
          "concept": "String",
          "caption": "String",
          "hashtags": ["String", "String"],
          "suggestedLink": "String (URL to inspiration, stock photo, or related video search)",
          "videoDetails": {
            "trendingAudioIdea": "String",
            "script": [{ "time": "0:00-0:03", "visual": "Visual description", "textOverlay": "Text" }]
          },
          "imageDetails": {
            "imageSearchKeyword": "String (One word for stock photo search)"
          }
        }
      ],
      "budgetAllocation": {
        "totalBudget": Number,
        "allocations": [
          { "platform": "String", "allocatedAmount": Number, "reasoning": "String" }
        ]
      },
      "engagementMetrics": [
        { "platform": "String", "expectedReach": Number, "expectedClicks": Number }
      ]
    }
    `;

    try {
        // Using 'gemini-2.0-flash-lite' for high speed and high quotas
        const model = genAI.getGenerativeModel({ 
            model: "gemini-2.5-flash", 
            generationConfig: { responseMimeType: "application/json" } 
        });
        
        const result = await model.generateContent(prompt);
        let aiText = result.response.text();

        // Defensive JSON parsing
        const startIdx = aiText.indexOf('{');
        const endIdx = aiText.lastIndexOf('}');
        if (startIdx !== -1 && endIdx !== -1) {
            aiText = aiText.substring(startIdx, endIdx + 1);
        }

        return JSON.parse(aiText);

    } catch (error) {
        // Catch the specific Quota Error (429) to gracefully handle it
        if (error.status === 429) {
            console.error("\n❌ GOOGLE API QUOTA EXCEEDED: You clicked generate too fast. Wait 30-60 seconds.\n");
            throw new Error("RATE_LIMIT");
        }
        
        console.error("Error in AI Service:", error);
        throw new Error("Failed to generate advanced AI strategy.");
    }
};

module.exports = { generateMarketingStrategy };