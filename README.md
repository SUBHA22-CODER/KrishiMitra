KrishiMitra — AI-Powered Agricultural Assistant

KrishiMitra is a modern, full-stack agricultural intelligence platform built with Next.js, designed to empower farmers with real-time insights, AI-driven recommendations, and data-backed decision-making tools.

It integrates AI, satellite data, and market intelligence into a single unified system to enhance productivity, sustainability, and profitability in agriculture.

🚀 Key Features
📊 Smart Dashboard
Centralized overview of farm activities
Quick access to insights and actions
🌿 AI Disease Scanner
Detect plant diseases using TensorFlow.js
Real-time image-based predictions
🌱 Soil Analysis
Soil health monitoring
Smart crop and fertilizer recommendations
🛰️ Satellite Monitoring
Farm visualization using Leaflet
Track land conditions via satellite imagery
🏛️ Government Schemes
Discover relevant agricultural schemes
Easy access to subsidies and benefits
💰 Market Intelligence
Real-time mandi price tracking
Helps farmers make better selling decisions
🤖 AI Advisor
Smart farming guidance powered by Google Gemini
Conversational and context-aware suggestions
🌾 Harvest Management
Track crop cycles
Optimize harvest planning
🧠 Tech Stack
Category	Technologies
Frontend	React 19, Tailwind CSS 4
Framework	Next.js 16
Language	TypeScript
AI/ML	TensorFlow.js, COCO-SSD, Gemini AI
Maps	Leaflet, React-Leaflet
Charts	Recharts
Icons	Lucide React
🏗️ Architecture Overview
Modular API-driven architecture using Next.js App Router
Client-side + server-side hybrid rendering
AI inference handled via browser + API endpoints
Scalable folder structure for feature expansion
📂 Project Structure
krishimitra-app/
│
├── app/
│   ├── api/
│   │   ├── advisor/      # AI advisory services
│   │   ├── chat/         # Conversational APIs
│   │   ├── disease/      # Disease detection models
│   │   ├── mandi/        # Market price APIs
│   │   ├── schemes/      # Govt schemes data
│   │   ├── voice/        # Voice processing
│   │   └── yolo/         # Object detection
│   │
│   ├── dashboard/        # Main dashboard UI
│   ├── soil/             # Soil intelligence module
│   ├── schemes/          # Govt schemes UI
│   ├── harvest/          # Harvest tracking
│   ├── satellite/        # Satellite monitoring
│   ├── advisor/          # AI advisor UI
│   ├── scanner/          # Disease scanner UI
│   └── page.tsx          # Landing page
│
├── public/
├── package.json
└── README.md
⚙️ Getting Started
🔧 Prerequisites
Node.js ≥ 18
npm / yarn
📥 Installation
# Clone repository
git clone https://github.com/<your-username>/krishimitra-app.git

# Navigate to project
cd krishimitra-app

# Install dependencies
npm install
▶️ Run Development Server
npm run dev

Open 👉 http://localhost:3000

🔐 Environment Variables

Create a .env.local file:

GOOGLE_API_KEY=your_google_api_key
📜 Available Scripts
Command	Description
npm run dev	Start development server
npm run build	Build production bundle
npm run start	Run production server
npm run lint	Run ESLint checks
🌍 Impact & Vision

KrishiMitra aims to:

Improve farmer decision-making using AI
Bridge the gap between technology and agriculture
Enable precision farming with real-time insights
Support sustainable and data-driven agriculture
📌 Future Enhancements
🌦️ Weather prediction integration
📡 IoT sensor data support
🗣️ Multi-language voice assistant
📊 Advanced analytics dashboard
🤝 Farmer community network
🤝 Contributing

Contributions are welcome!

# Fork the repo
# Create a new branch
# Submit a Pull Request
📄 License

This project is licensed under the MIT License.
