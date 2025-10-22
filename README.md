# SEO Peek

**SEO Peek** is an interactive web application that lets you analyze any website's SEO meta tags with visual feedback and preview cards for Google, Facebook, and Twitter.

## Features

- **URL Analysis**: Enter any website URL and get instant SEO analysis
- **Visual Dashboard**: Interactive checklist showing SEO tag statuses with:
  - ✅ Valid tag
  - ⚠️ Missing or suboptimal
  - ❌ Broken or misused
- **SEO Score**: Get a total score out of 100 based on tag quality and completeness
- **Preview Cards**: See how your site appears on:
  - Google search results
  - Facebook shares
  - Twitter shares
- **JSON Rules Engine**: Configurable SEO best practices validation
- **Dark Theme**: Beautiful, modern UI matching the latest design trends

## Tech Stack

### Backend
- **Node.js** + **Express**: RESTful API server
- **Axios**: HTTP client for fetching website HTML
- **Cheerio**: HTML parsing and meta tag extraction
- **CORS**: Cross-origin resource sharing

### Frontend
- **React**: Component-based UI
- **Axios**: API communication
- **CSS3**: Custom styling with dark theme

## Project Structure

```
SEO analyzer Claude Code/
├── backend/
│   ├── server.js              # Express server
│   ├── seoParser.js           # HTML parsing logic
│   ├── seoValidator.js        # Validation and scoring
│   ├── seoRules.json          # Rules engine configuration
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── SEODashboard.js      # Tag status dashboard
│   │   │   ├── SEODashboard.css
│   │   │   ├── PreviewCards.js      # Google/FB/Twitter previews
│   │   │   └── PreviewCards.css
│   │   ├── App.js             # Main application
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:3001`

For development with auto-reload:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## Usage

1. **Start both servers**: Make sure both backend (port 3001) and frontend (port 3000) are running
2. **Enter a URL**: Type any website URL in the input field (e.g., `https://example.com`)
3. **Click "Peek"**: The app will analyze the website and display results
4. **Review the dashboard**: Check the status of each SEO tag
5. **View previews**: See how the page appears on Google, Facebook, and Twitter
6. **Check your score**: Review the overall SEO score and recommendations

## SEO Tags Analyzed

### Basic Meta Tags
- **Title**: Page title (optimal: 30-60 characters)
- **Description**: Meta description (optimal: 120-160 characters)
- **Canonical**: Canonical URL for duplicate content handling
- **Robots**: Indexing and following instructions

### Open Graph (Facebook)
- `og:title`: Title for social shares
- `og:description`: Description for social shares
- `og:image`: Image for social shares
- `og:url`: Canonical URL for social shares
- `og:type`: Content type
- `og:site_name`: Website name

### Twitter Card
- `twitter:card`: Card type (summary, summary_large_image, etc.)
- `twitter:title`: Title for Twitter shares
- `twitter:description`: Description for Twitter shares
- `twitter:image`: Image for Twitter shares
- `twitter:site`: Twitter handle of the website
- `twitter:creator`: Twitter handle of content creator

## Scoring System

The SEO score is calculated out of 100 points based on:

- **Title** (20 points): Presence, length, and quality
- **Description** (20 points): Presence, length, and quality
- **Open Graph** (20 points): Completeness of OG tags
- **Twitter Card** (15 points): Completeness of Twitter tags
- **Robots** (15 points): Proper indexing configuration
- **Canonical** (10 points): Presence and validity

## Customizing Rules

Edit `backend/seoRules.json` to customize validation rules, weights, and scoring criteria.

Example rule structure:
```json
{
  "rules": {
    "title": {
      "weight": 20,
      "checks": [
        {
          "type": "length",
          "min": 30,
          "max": 60,
          "message": "Title should be between 30-60 characters",
          "severity": "warning",
          "points": -5
        }
      ]
    }
  }
}
```

## API Endpoints

### POST /api/analyze
Analyzes a website URL and returns SEO data.

**Request:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "success": true,
  "url": "https://example.com",
  "score": 86,
  "tagStatuses": {
    "title": {
      "status": "valid",
      "value": "Example Domain",
      "issues": []
    },
    ...
  },
  "seoData": {
    "title": "Example Domain",
    "description": "Example description",
    ...
  }
}
```

## Error Handling

The application handles various error scenarios:
- Invalid URL format
- Website not found (404)
- Request timeout
- Network errors
- CORS issues

## Development

### Adding New Features

1. **New validation rule**: Add to `backend/seoRules.json`
2. **New tag extraction**: Update `backend/seoParser.js`
3. **New preview**: Add component to `frontend/src/components/`
4. **Styling changes**: Update corresponding `.css` files

### Testing

Test the application with various websites:
- Well-optimized sites (should score high)
- Sites missing meta tags (should show warnings)
- Sites with noindex robots (should show errors)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Known Limitations

- Cannot analyze websites that block automated requests
- Some websites may require authentication
- CORS restrictions may prevent analyzing certain URLs
- Image previews depend on image URLs being publicly accessible

## Future Enhancements

- Export reports as PDF
- Historical tracking of SEO scores
- Batch URL analysis
- Mobile preview cards
- Schema.org structured data analysis
- Sitemap analysis
- Performance metrics integration

## License

MIT

## Author

Built with Claude Code
