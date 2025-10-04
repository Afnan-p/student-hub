const axios = require('axios');

const fetchYouTubeVideos = async (query) => {
  const API_KEY = process.env.YOUTUBE_API_KEY;
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=${query}&key=${API_KEY}`;

  try {
    const { data } = await axios.get(url);
    return data.items.map((item) => ({
      title: item.snippet.title,
      videoId: item.id.videoId,
      thumbnail: item.snippet.thumbnails.high.url,
    }));
  } catch (error) {
    console.error('YouTube API error:', error.message);
    return [];
  }
};

module.exports = { fetchYouTubeVideos };
