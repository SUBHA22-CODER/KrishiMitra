KrishiMitra — AI-Powered Agricultural Assistant

KrishiMitra is a modern, full-stack agricultural intelligence platform built with Next.js, designed to empower farmers with real-time insights, AI-driven recommendations, and data-backed decision-making tools.

It integrates AI, satellite data, and market intelligence into a single unified system to enhance productivity, sustainability, and profitability in agriculture.

# Krishimitra
A comprehensive agricultural assistant application built with Next.js, designed to help farmers with crop management, disease detection, government schemes, market prices, and AI-powered advice.
## Features
- **Dashboard** - Overview of farm statistics and quick actions
- **Disease Scanner** - AI-powered plant disease detection using TensorFlow.js
- **Soil Analysis** - Soil health monitoring and recommendations
- **Satellite View** - Farm visualization with satellite imagery
- **Government Schemes** - Information about agricultural schemes and subsidies
- **Market Prices** - Real-time mandi (market) prices for crops
- **AI Advisor** - Smart agricultural guidance using Google Gemini AI
- **Harvest Management** - Track and manage harvest cycles
## Tech Stack
- **Framework**: Next.js 16.2.1
- **UI**: React 19, Tailwind CSS 4
- **AI/ML**: TensorFlow.js, COCO-SSD, Google Generative AI
- **Maps**: Leaflet, React-Leaflet
- **Charts**: Recharts
- **Icons**: Lucide React
- **Language**: TypeScript
## Getting Started
### Prerequisites
- Node.js 18+ 
- npm or yarn
### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd krishimitra-app
# Install dependencies
npm install
# Run development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
## Project Structure
```
├── app/
│   ├── api/              # API routes
│   │   ├── advisor/      # AI advisor endpoint
│   │   ├── chat/         # Chat API
│   │   ├── disease/      # Disease detection
│   │   ├── mandi/        # Market prices
│   │   ├── schemes/      # Government schemes
│   │   ├── voice/        # Voice processing
│   │   └── yolo/         # Object detection
│   ├── dashboard/        # Main dashboard
│   ├── soil/             # Soil analysis
│   ├── schemes/          # Government schemes
│   ├── harvest/          # Harvest management
│   ├── satellite/        # Satellite view
│   ├── advisor/          # AI advisor
│   ├── scanner/          # Disease scanner
│   └── page.tsx          # Landing page
├── package.json
└── README.md
```
## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
## Environment Variables
Create a `.env.local` file with:
```env
GOOGLE_API_KEY=your_google_api_key
```
## License
MIT
