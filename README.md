# Shipping Baseball League Website

A comprehensive, production-ready website for the Shipping Baseball League - promoting world peace through baseball.

## 🚀 Features

### Core Functionality
- **News & Updates**: CMS-ready news section with categories and search
- **Game Schedules**: Interactive schedule with filtering and calendar view
- **Scores & Standings**: Real-time scores display with league standings
- **Teams & Players**: Detailed team and player profiles with statistics
- **Live Feed**: Real-time game updates with auto-refresh capability
- **Discussion Forum**: Moderated forum with categories and thread management
- **Photo & Video Gallery**: Media gallery with lightbox functionality
- **Franchise Auction**: Pre-launch auction section with bidding interface

### Technical Features
- **Mobile-First Design**: Fully responsive across all devices
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Performance**: Optimized with Vite for fast loading
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Integration Ready**: API endpoints prepared for external services

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```
   The production build will be in the `dist` folder.

## 🏗️ Project Structure

```
├── src/
│   ├── components/          # Reusable components
│   │   ├── Layout.jsx       # Main layout with navigation
│   │   └── SouthAmericaMap.jsx  # Interactive map component
│   ├── pages/               # Page components
│   │   ├── Home.jsx         # Homepage
│   │   ├── News.jsx         # News section
│   │   ├── Schedule.jsx     # Game schedules
│   │   ├── Scores.jsx       # Scores and standings
│   │   ├── Teams.jsx        # Teams listing
│   │   ├── TeamDetail.jsx   # Team detail page
│   │   ├── Players.jsx      # Players listing
│   │   ├── PlayerDetail.jsx # Player detail page
│   │   ├── LiveFeed.jsx     # Live game updates
│   │   ├── Forum.jsx        # Discussion forum
│   │   ├── Gallery.jsx      # Photo/video gallery
│   │   └── Auction.jsx      # Franchise auction
│   ├── utils/               # Utility functions
│   │   └── seo.js           # SEO helpers
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
└── vite.config.js           # Vite configuration
```

## 🔌 Integration Points

### Live Scoring Data
The live feed component (`src/pages/LiveFeed.jsx`) is designed to integrate with your scoring system:

```javascript
// Replace the generateLiveUpdates() function with API call
const fetchLiveUpdates = async () => {
  const response = await fetch('YOUR_API_ENDPOINT/live-updates')
  const data = await response.json()
  return data
}
```

### Auction Platform
The auction page (`src/pages/Auction.jsx`) includes integration points for:

- **Bid Submission**: Connect the "Place Bid" button to your auction API
- **Real-time Updates**: Replace static data with WebSocket or polling
- **Payment Processing**: Integrate payment gateway after successful bid

Example integration:
```javascript
const submitBid = async (slotId, bidAmount) => {
  const response = await fetch('YOUR_AUCTION_API/bid', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slotId, bidAmount })
  })
  return response.json()
}
```

### CMS Integration
For WordPress/Drupal integration:

1. **News Articles**: Replace static data in `src/pages/News.jsx` with CMS API calls
2. **Team/Player Data**: Connect to your CMS database for dynamic content
3. **Gallery Media**: Link to your media library API

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  primary: { /* your colors */ },
  baseball: { /* theme colors */ }
}
```

### Content
- Update team data in `src/pages/Teams.jsx`
- Modify player information in `src/pages/Players.jsx`
- Customize news articles in `src/pages/News.jsx`

## 📱 Mobile Responsiveness

All components are built with mobile-first design:
- Responsive navigation with mobile menu
- Grid layouts that adapt to screen size
- Touch-friendly buttons and interactions
- Optimized images and media

## 🔍 SEO Features

- Meta tags for all pages
- Open Graph tags for social sharing
- Structured data (Schema.org) ready
- Semantic HTML structure
- Fast page load times

## 🧪 Testing

Before deployment:
1. Test all navigation links
2. Verify responsive design on multiple devices
3. Check form submissions (when integrated)
4. Test API integrations
5. Validate SEO meta tags

## 📝 Hand-off Notes

### For Your Development Team

1. **Environment Variables**: Create a `.env` file for API endpoints:
   ```
   VITE_API_URL=your_api_url
   VITE_AUCTION_API=your_auction_api
   VITE_LIVE_SCORING_API=your_scoring_api
   ```

2. **Content Management**: 
   - Set up your CMS (WordPress/Drupal recommended)
   - Configure API endpoints for dynamic content
   - Set up media library for gallery images

3. **Auction Platform**:
   - Integrate external bidding system
   - Set up payment processing
   - Configure real-time bid updates

4. **Live Scoring**:
   - Connect scoring system API
   - Set up WebSocket or polling for updates
   - Configure auto-refresh intervals

5. **Forum Moderation**:
   - Set up user authentication
   - Configure moderation tools
   - Set up email notifications

### Maintenance Checklist

- [ ] Update news articles regularly
- [ ] Keep game schedules current
- [ ] Update scores after each game
- [ ] Moderate forum discussions
- [ ] Add new gallery content
- [ ] Monitor auction status
- [ ] Update team/player statistics
- [ ] Review and update SEO content

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Netlify**: Connect GitHub repo, auto-deploy on push
- **Vercel**: Similar to Netlify, excellent for React apps
- **Traditional Hosting**: Upload `dist` folder to your server

### Post-Deployment
1. Configure domain and SSL
2. Set up analytics (Google Analytics, etc.)
3. Configure CDN for static assets
4. Set up monitoring and error tracking

## 📞 Support

For questions or issues:
- Review component code comments
- Check integration documentation in each page component
- Refer to React Router and Tailwind CSS documentation

## 📄 License

This project is proprietary software for Shipping Baseball League.

---

**Built with React, Tailwind CSS, and Vite** ⚡
