# Cricbuzz Clone

A pixel-perfect, fully functional replica of the Cricbuzz web application with an AI assistant.

## Features

- 🏏 Live match scores and updates
- 📅 Match schedules
- 📰 Latest cricket news
- 🎥 Featured videos section
- 🤖 AI Cricket Assistant chatbot
- 📱 Fully responsive design
- 🎨 Pixel-perfect Cricbuzz styling

## Quick Start

### Option 1: Open directly
Simply open `index.html` in your browser.

### Option 2: Local development server
```bash
# Install dependencies
npm install

# Start development server
npm start
```
Then open http://localhost:3000

## Deployment

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```

### Deploy to GitHub Pages
1. Push to GitHub
2. Go to Settings → Pages
3. Select branch and save

## Project Structure

```
cricbuzz/
├── index.html          # Main HTML file
├── package.json        # npm configuration
├── vercel.json         # Vercel deployment config
├── netlify.toml        # Netlify deployment config
├── styles/
│   ├── main.css        # Core styles
│   ├── header.css      # Header/navigation
│   ├── ticker.css      # Match ticker bar
│   ├── matches.css     # Match cards
│   ├── news.css        # News section
│   ├── responsive.css  # Responsive breakpoints
│   └── ai-assistant.css # AI chatbot styles
└── js/
    ├── app.js          # Main application logic
    ├── data.js         # Mock cricket data
    └── ai-assistant.js # AI chatbot functionality
```

## Tech Stack

- HTML5
- CSS3 (vanilla)
- JavaScript (ES6+)
- No frameworks - pure vanilla!

## License

MIT - Educational purposes only
