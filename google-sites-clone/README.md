# Google Sites Clone

A pixel-perfect clone of Google Sites for professional portfolio creation.

## Features

- 📋 Create new sites from templates (Blank, Portfolio, Family, Event, etc.)
- 📁 Manage recent sites with filtering and sorting
- ✏️ Full site editor with Insert, Pages, and Themes panels
- 🔍 Search functionality
- 👤 Profile management popup
- 📱 Google Apps grid popup

## Getting Started

### Prerequisites

- Node.js 16 or higher
- npm

### Installation

```bash
npm install
```

### Running Locally

```bash
npm start
```

This will start the server and open http://localhost:3001 in your browser.

### Alternative Commands

```bash
npm run dev    # Development mode with no caching
npm run serve  # Serve on port 8080
```

## Deployment

This is a static site that can be deployed to:

- **AWS S3** - Static website hosting
- **Netlify** - Drag and drop deployment
- **Vercel** - Connect GitHub repo
- **GitHub Pages** - Free hosting

### Deploy to Netlify

Simply drag the project folder to [netlify.com/drop](https://app.netlify.com/drop)

### Deploy to AWS S3

1. Create an S3 bucket with static website hosting enabled
2. Upload all files (index.html, styles.css, app.js, favicon.svg)
3. Configure bucket policy for public access

## Tech Stack

- HTML5
- CSS3 (Material Design inspired)
- Vanilla JavaScript
- http-server (development)

## File Structure

```
google-sites-clone/
├── index.html      # Main HTML structure
├── styles.css      # CSS styling (Material Design)
├── app.js          # JavaScript functionality
├── favicon.svg     # Site icon
├── package.json    # npm configuration
└── README.md       # Documentation
```

## License

MIT
