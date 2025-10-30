# FarmChainX - AI-Driven Agricultural Traceability Network

A complete frontend implementation for an agricultural supply chain traceability platform connecting Farmers → Distributors → Retailers → Consumers.

## 🌿 Overview

FarmChainX provides transparent, AI-powered tracking of agricultural products from farm to fork. Built with React, TypeScript, and Tailwind CSS, this frontend is ready to connect to your Node.js + MySQL backend.

## ✨ Features

### Core Pages
- **Home**: Hero section with mission statement, features showcase, and role-based CTAs
- **Role-based Dashboards**: Admin, Farmer, Distributor, Retailer, and Consumer views
- **Product Tracing**: QR code scanning with complete farm-to-fork timeline visualization
- **Authentication**: Login and registration flows (mock API ready)
- **About**: Mission statement and platform overview

### AI-Powered Features (Mock Ready)
- Predictive crop yield analysis
- Sensor anomaly detection
- Consumer insights analytics
- Spoilage alert system
- Document recognition placeholder

### Tech Stack
- **Framework**: React 18 with TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui with glassmorphism effects
- **State Management**: React Query (TanStack Query)
- **Fonts**: Playfair Display (serif) + Inter (sans-serif)
- **Icons**: Lucide React

## 🎨 Design System

The application uses a comprehensive design system with:
- **Colors**: Agricultural green primary, earthy brown secondary, fresh green accent
- **Effects**: Glassmorphism cards, backdrop blur, soft shadows
- **Typography**: Serif headings for vintage feel, modern sans-serif body
- **Animations**: Fade-in, slide, float, and glow effects
- **Responsive**: Mobile-first design with breakpoints

## 📦 Mock Data Structure

The project includes complete mock data for:
- Users (Farmer, Distributor, Retailer, Admin, Consumer)
- Crops with QR codes, locations, and certifications
- Trace events with timestamps, actors, and environmental data
- AI insights (yield predictions, anomaly detection, consumer trends)
- Analytics dashboard data

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project
cd farmchainx

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:8080` to view the application.

### Demo Credentials

**Farmer Account**:
- Email: `john@farmchainx.com`
- Password: any

**Admin Account**:
- Email: `admin@farmchainx.com`
- Password: any

**Demo QR Code**: `FCX-CROP001-2025`

## 🔌 Connecting to Backend

### Mock API Structure

The project includes mock API utilities in `src/lib/mockApi.ts`:

```typescript
// Authentication
mockAuth.login(email, password)
mockAuth.register(name, email, password, role)
mockAuth.logout()
mockAuth.getCurrentUser()

// Crops Management
mockCropsApi.getCrops(farmerId?)
mockCropsApi.getCropById(id)
mockCropsApi.createCrop(crop)
mockCropsApi.updateCrop(id, updates)

// Traceability
mockTraceApi.getTraceEvents(cropId)
mockTraceApi.addTraceEvent(event)
mockTraceApi.verifyCrop(qrCode)

// AI Insights
mockAIApi.getInsights(filters?)
mockAIApi.predictYield(cropId)

// Analytics
mockAnalyticsApi.getDashboardStats(role)
```

### Backend Integration Steps

1. **Replace Mock API Calls**: Update `src/lib/mockApi.ts` to call your Node.js backend
2. **Configure API Base URL**: Add environment variable for API endpoint
3. **JWT Token Handling**: Implement token storage and refresh logic
4. **WebSocket Integration**: For real-time sensor data and notifications
5. **File Upload**: Connect image upload for crop photos and certificates

### Sample MySQL Schema

```sql
-- Users table
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'farmer', 'distributor', 'retailer', 'consumer') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crops table
CREATE TABLE crops (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  variety VARCHAR(255),
  farmer_id VARCHAR(36) REFERENCES users(id),
  planted_date DATE NOT NULL,
  harvest_date DATE,
  quantity DECIMAL(10, 2),
  unit VARCHAR(20),
  status ENUM('planted', 'growing', 'harvested', 'in-transit', 'retail', 'sold'),
  qr_code VARCHAR(255) UNIQUE NOT NULL,
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  location_address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trace events table
CREATE TABLE trace_events (
  id VARCHAR(36) PRIMARY KEY,
  crop_id VARCHAR(36) REFERENCES crops(id),
  timestamp TIMESTAMP NOT NULL,
  type ENUM('planted', 'treated', 'harvested', 'packed', 'shipped', 'received', 'stocked', 'sold'),
  actor_id VARCHAR(36) REFERENCES users(id),
  location VARCHAR(255),
  details TEXT,
  temperature DECIMAL(5, 2),
  humidity DECIMAL(5, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- AI insights table
CREATE TABLE ai_insights (
  id VARCHAR(36) PRIMARY KEY,
  type ENUM('yield-prediction', 'anomaly-detection', 'consumer-trend', 'spoilage-alert'),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  confidence DECIMAL(3, 2),
  severity ENUM('low', 'medium', 'high'),
  timestamp TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 📁 Project Structure

```
src/
├── assets/              # Generated images
├── components/
│   ├── ui/             # shadcn components + GlassCard
│   └── Layout/         # Navbar, Footer
├── lib/
│   ├── mockApi.ts      # Mock API utilities
│   ├── mockData.ts     # Sample data & types
│   └── utils.ts        # Utility functions
├── pages/
│   ├── Home.tsx        # Landing page
│   ├── About.tsx       # About page
│   ├── Login.tsx       # Login form
│   ├── Register.tsx    # Registration form
│   ├── Dashboard.tsx   # Role-based dashboard
│   ├── Trace.tsx       # Product tracing interface
│   └── NotFound.tsx    # 404 page
├── App.tsx             # Router configuration
├── main.tsx            # Entry point
└── index.css           # Design system tokens
```

## 🎯 Next Steps

1. **Backend Setup**: Create Node.js API with Express + MySQL
2. **Authentication**: Implement JWT-based auth with refresh tokens
3. **Real-time Features**: Add WebSocket for live sensor data
4. **AI Integration**: Connect ML models for yield prediction and anomaly detection
5. **QR Generation**: Implement actual QR code generation library
6. **File Storage**: Set up S3 or similar for image uploads
7. **Notifications**: Implement push notifications or email alerts
8. **Testing**: Add unit tests with Jest and E2E tests with Playwright
9. **Deployment**: Deploy frontend to Vercel/Netlify and backend to cloud provider

## 📝 Environment Variables (Future)

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:3000
VITE_STORAGE_BUCKET=your-s3-bucket
```

## 🤝 Contributing

This is a frontend template ready for backend integration. When connecting your backend:
1. Maintain the existing TypeScript interfaces
2. Keep the design system consistent
3. Preserve responsive layouts
4. Update mock data with real data gradually

## 📄 License

MIT License - feel free to use this template for your agricultural traceability projects.

## 🌾 Credits

Built with modern web technologies and a passion for transparent, sustainable agriculture.
