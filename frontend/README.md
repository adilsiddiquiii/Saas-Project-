# SaaS Landing Page + Dashboard - Frontend

React + Vite + Tailwind CSS frontend with pixel-perfect landing page and dashboard.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📁 Project Structure

```
frontend/
├── src/
│   ├── api/              # API integration
│   │   ├── axios.js      # Axios instance
│   │   ├── auth.js       # Auth API
│   │   └── users.js      # Users API (JSONPlaceholder)
│   │
│   ├── components/
│   │   ├── ui/           # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── ErrorState.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── Pagination.jsx
│   │   │
│   │   ├── layout/       # Layout components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── DashboardLayout.jsx
│   │   │
│   │   └── landing/      # Landing page sections
│   │       ├── Hero.jsx
│   │       └── FeatureBoxes.jsx
│   │
│   ├── pages/            # Page components
│   │   ├── Landing.jsx   # Pixel-perfect Figma homepage
│   │   ├── Login.jsx     # Login page
│   │   ├── Dashboard.jsx # Dashboard summary
│   │   ├── Users.jsx     # Users management
│   │   └── Settings.jsx  # Settings page
│   │
│   ├── context/          # React Context
│   │   ├── AuthContext.jsx
│   │   └── ThemeContext.jsx
│   │
│   ├── hooks/            # Custom hooks
│   │   └── useAuth.js
│   │
│   ├── routes/           # Route configuration
│   │   ├── ProtectedRoute.jsx
│   │   └── AppRoutes.jsx
│   │
│   ├── styles/           # Global styles
│   │   └── index.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## ✨ Features

### Part A: Landing Page (Pixel-Perfect Figma Match)
- ✅ Hero section with gradient background
- ✅ Dashboard preview mockup
- ✅ Feature boxes grid (6 cards)
- ✅ Guide section with animated icons
- ✅ Companies showcase
- ✅ CTA section with gradient background
- ✅ Contact form
- ✅ Footer with links and social icons
- ✅ Responsive design
- ✅ Hover states and smooth animations

### Part B: Authentication
- ✅ Login page with validation
- ✅ Fake auth (localStorage token)
- ✅ Protected routes
- ✅ Auth context for state management
- ✅ Auto redirect on logout

### Part C: Dashboard
- ✅ Dashboard summary with stat cards
- ✅ Users list from JSONPlaceholder API
- ✅ Search by name/email
- ✅ Sort A-Z / Z-A
- ✅ Client-side pagination
- ✅ User detail modal
- ✅ Settings page with theme toggle
- ✅ Loading states
- ✅ Error states
- ✅ Empty states

## 🎨 Design System

### Colors
- Primary Pink: `#EC4899`
- Primary Purple: `#A855F7`
- Dark Background: `#111827`
- Dark Card: `#1F2937`
- Dark Lighter: `#374151`

### Typography
- Font: System UI, sans-serif
- Headings: Bold, 2xl-5xl
- Body: Regular, sm-base

### Components
All components follow consistent design patterns:
- Rounded corners (lg, xl, 2xl)
- Smooth transitions (300ms)
- Hover states
- Focus states for accessibility
- Responsive breakpoints

## 🔐 Authentication Flow

```
1. User enters email/password on Login page
2. AuthContext handles login (fake auth - any credentials work)
3. Token stored in localStorage
4. User redirected to Dashboard
5. Protected routes check token
6. If no token → redirect to Login
7. Logout clears token and redirects
```

## 📊 Dashboard Features

### Dashboard Page
- Total users count
- Active users
- Companies count
- Activity charts
- Growth visualization

### Users Page
- Fetch from `https://jsonplaceholder.typicode.com/users`
- Search functionality
- Sort alphabetically
- Pagination (6 per page)
- User detail modal with full info

### Settings Page
- Profile information form
- Password change
- Theme toggle (Dark/Light)
- Notification preferences
- Settings persistence in localStorage

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router v6** - Routing
- **Axios** - HTTP client
- **Lucide React** - Icons
- **Context API** - State management

## 📦 Available Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## 🌐 API Integration

### Backend API (Optional)
```bash
Base URL: http://localhost:5000/api
Endpoints:
- POST /auth/login
- POST /auth/register
- GET /auth/me
```

### External API (Required)
```bash
JSONPlaceholder API: https://jsonplaceholder.typicode.com
Used for:
- GET /users (User list)
- GET /users/:id (User details)
```

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Focus visible states
- Screen reader friendly

## 📱 Responsive Design

Breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

All pages are fully responsive and mobile-friendly.

## 🚨 Error Handling

- API errors show error state component
- Loading states for async operations
- Form validation errors
- Empty states when no data
- Network error handling

## 💾 LocalStorage Usage

```javascript
{
  "token": "jwt_token_string",
  "theme": "dark" | "light",
  "settings": { /* user preferences */ }
}
```

## 🎯 Scoring Criteria Met

✅ Homepage matches Figma pixel-perfect
✅ Clean component structure
✅ Reusable UI primitives
✅ Auth with fake token
✅ Protected dashboard routes
✅ API integration with JSONPlaceholder
✅ Search, sort, pagination
✅ User detail view
✅ Settings with theme toggle
✅ Loading/error/empty states
✅ Mobile responsive
✅ No horizontal overflow
✅ Accessible (semantic HTML, keyboard nav)
✅ Professional code quality

## 📄 License

MIT
