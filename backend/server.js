const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { parseSEO } = require('./seoParser');
const { validateSEO } = require('./seoValidator');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SEO Peek API is running' });
});

// Main SEO analysis endpoint
app.post('/api/analyze', async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Validate URL format
    let validUrl;
    try {
      validUrl = new URL(url);
    } catch (e) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    console.log(`Analyzing URL: ${url}`);

    // Fetch the HTML content
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      timeout: 10000, // 10 second timeout
      maxRedirects: 5
    });

    const html = response.data;

    // Parse SEO data
    const seoData = parseSEO(html);

    // Validate and score
    const result = validateSEO(seoData);

    res.json({
      success: true,
      url: url,
      ...result
    });

  } catch (error) {
    console.error('Error analyzing URL:', error.message);

    if (error.code === 'ENOTFOUND') {
      return res.status(404).json({
        error: 'Website not found. Please check the URL and try again.'
      });
    }

    if (error.code === 'ETIMEDOUT' || error.code === 'ECONNABORTED') {
      return res.status(408).json({
        error: 'Request timed out. The website took too long to respond.'
      });
    }

    res.status(500).json({
      error: 'Failed to analyze URL. Please try again.',
      details: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 SEO Peek backend running on port ${PORT}`);
  console.log(`📍 API endpoint: http://localhost:${PORT}/api/analyze`);
});
