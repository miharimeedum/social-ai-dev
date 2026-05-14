const axios = require('axios');

exports.searchStockVideos = async (query) => {
    try {
        const response = await axios.get(`https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=9`, {
            headers: { 'Authorization': process.env.PEXELS_API_KEY }
        });
        return { success: true, videos: response.data.videos };
    } catch (error) {
        console.error("Pexels Video API Error:", error.message);
        throw new Error("Failed to fetch videos from Pexels.");
    }
};