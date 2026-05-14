const Groq = require('groq-sdk');
const axios = require('axios');

exports.generateCreativePost = async ({ brandName, targetAudience, platform, tone, concept, postType, generateMultiple }) => {
    try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

        // ===============================================
        // BATCH GENERATOR FOR STANDALONE CREATIVES 
        // ===============================================
        if (generateMultiple) {
            const prompt = `Act as an elite Creative Director and Master Social Media Copywriter. 
            Generate 3 distinct, beautifully written, and highly creative post variations based on:
            - Brand/Topic: ${brandName || 'Business'}
            - Target Audience: ${targetAudience || 'General Audience'}
            - Platform: ${platform || 'Instagram'}
            - Tone: ${tone || 'Premium'}
            - Post Category: ${postType || 'Mixed Variations'}

            CRITICAL CREATIVE INSTRUCTIONS:
            - Ensure all 3 generated posts strictly follow the requested "Post Category" (${postType || 'Mixed Variations'}). 
            - Use evocative, captivating, and premium language that instantly draws the reader in.
            - Think like a high-end ad agency. Paint a picture with your words. Avoid generic corporate jargon.

            Return a JSON object strictly in this format:
            {
                "posts": [
                    {
                        "concept": "Creative Angle Name (e.g., 'The Visionary Hook')",
                        "caption": "A beautifully crafted, highly engaging post caption with appropriate emojis...",
                        "hashtags": ["#premium", "#creative", "#tag3"],
                        "cta": "Clear, punchy Call to Action",
                        "searchQuery": "2 or 3 highly descriptive keywords for a stunning stock photo search",
                        "textOverlay": "A bold, punchy 3-5 word phrase to be visually overlaid ON the image"
                    }
                ]
            }`; // Must return exactly 3 objects in the array.

            const chatCompletion = await groq.chat.completions.create({
                messages: [{ role: 'user', content: prompt }],
                model: 'llama-3.3-70b-versatile',
                response_format: { type: 'json_object' }
            });

            let aiText = chatCompletion.choices[0].message.content;
            const startIdx = aiText.indexOf('{');
            const endIdx = aiText.lastIndexOf('}');
            if (startIdx !== -1 && endIdx !== -1) { aiText = aiText.substring(startIdx, endIdx + 1); }
            const postData = JSON.parse(aiText);

            // Fetch Pexels images concurrently for all 3 posts for maximum speed
            const populatedPosts = await Promise.all(postData.posts.map(async (post) => {
                let image_url = null;
                try {
                    const query = post.searchQuery || brandName;
                    const pexelsRes = await axios.get(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`, {
                        headers: { 'Authorization': process.env.PEXELS_API_KEY }
                    });
                    if (pexelsRes.data.photos && pexelsRes.data.photos.length > 0) {
                        image_url = pexelsRes.data.photos[0].src.large2x;
                    }
                } catch (pexErr) {
                    console.error("Pexels fetch failed:", pexErr.message);
                }
                return { ...post, image_url };
            }));

            return { success: true, isMultiple: true, posts: populatedPosts };
        }

        // ===============================================
        // EXISTING SINGLE GENERATOR FOR STRATEGY TAB 
        // ===============================================
        const prompt = `Act as an elite Creative Director. Generate a beautifully written, highly engaging creative post based on:
        - Brand/Product: ${brandName || 'Business'}
        - Target Audience: ${targetAudience || 'General Audience'}
        - Platform: ${platform || 'Instagram'}
        - Tone: ${tone || 'Professional'}
        - Concept: ${concept || 'General Promotion'}

        Use evocative, premium language. Return a JSON object strictly in this format:
        {
            "caption": "A beautifully crafted, highly engaging post caption with emojis...",
            "hashtags": ["#tag1", "#tag2", "#tag3"],
            "cta": "Clear, concise Call to Action text",
            "searchQuery": "2 or 3 highly descriptive keywords for a stock photo search",
            "textOverlay": "A bold, punchy 3-5 word phrase to be visually overlaid ON the image"
        }`;

        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.3-70b-versatile',
            response_format: { type: 'json_object' }
        });

        let aiText = chatCompletion.choices[0].message.content;
        const startIdx = aiText.indexOf('{');
        const endIdx = aiText.lastIndexOf('}');
        if (startIdx !== -1 && endIdx !== -1) { aiText = aiText.substring(startIdx, endIdx + 1); }
        const postData = JSON.parse(aiText);
        
        let image_url = null;
        try {
            const query = postData.searchQuery || concept || brandName;
            const pexelsRes = await axios.get(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`, {
                headers: { 'Authorization': process.env.PEXELS_API_KEY }
            });
            if (pexelsRes.data.photos && pexelsRes.data.photos.length > 0) {
                image_url = pexelsRes.data.photos[0].src.large2x;
            }
        } catch (pexErr) { console.error("Pexels fetch failed:", pexErr.message); }
        
        return { 
            caption: postData.caption, hashtags: postData.hashtags, 
            cta: postData.cta, textOverlay: postData.textOverlay, image_url: image_url
        };
    } catch (error) {
        console.error("Creative Post Gen Error:", error);
        throw new Error("Failed to generate creative post.");
    }
};