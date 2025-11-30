# CompanyHub - City-wise Company Discovery Platform

## Overview
CompanyHub is a comprehensive web application that allows students to search and discover companies by city and domain. The platform features a modern UI/UX with React, TailwindCSS v4, and a full-stack architecture with Express backend.

## Project Structure
```
├── src/
│   ├── components/
│   │   ├── Company/
│   │   │   └── CompanyCard.jsx    # Company card for grid display
│   │   ├── Layout/
│   │   │   ├── Header.jsx         # Navigation header
│   │   │   ├── Footer.jsx         # Site footer
│   │   │   └── Layout.jsx         # Main layout wrapper
│   │   └── UI/
│   │       ├── Badge.jsx          # Status badges
│   │       ├── Button.jsx         # Reusable button
│   │       ├── Card.jsx           # Card containers
│   │       ├── EmptyState.jsx     # Empty state display
│   │       ├── Input.jsx          # Form inputs
│   │       ├── LoadingSpinner.jsx # Loading indicators
│   │       ├── Pagination.jsx     # Pagination controls
│   │       └── Select.jsx         # Select dropdowns
│   ├── hooks/
│   │   └── useCompanies.js        # React Query hooks for data fetching
│   ├── pages/
│   │   ├── HomePage.jsx           # Landing page with hero & stats
│   │   ├── SearchPage.jsx         # Company search with filters
│   │   ├── CompanyDetailPage.jsx  # Full company details
│   │   └── NotFoundPage.jsx       # 404 page
│   ├── services/
│   │   └── api.js                 # API service layer
│   ├── App.jsx                    # Main app component with routing
│   ├── index.css                  # TailwindCSS v4 styles
│   └── main.jsx                   # React entry point
├── server/
│   └── index.js                   # Express API server (port 3001)
├── vite.config.js                 # Vite configuration
├── postcss.config.mjs             # PostCSS with TailwindCSS
└── package.json                   # Dependencies
```

## Key Features
- **Company Search**: Filter companies by city, domain, and hiring status
- **City & Domain Browse**: Quick access buttons on homepage
- **Company Details**: Full information including tech stack, benefits, contact
- **Hiring Status**: Visual indicators (Actively Hiring, Hiring, Not Hiring)
- **Responsive Design**: Mobile-first approach with fluid layouts
- **Animations**: Smooth transitions with Framer Motion

## Tech Stack
- **Frontend**: React 19, Vite, TailwindCSS v4, Wouter (routing), React Query
- **Backend**: Express.js (port 3001)
- **Styling**: TailwindCSS v4 with custom theme, Framer Motion
- **Icons**: Lucide React

## API Endpoints
- `GET /api/stats` - Platform statistics
- `GET /api/companies` - List companies with filters
- `GET /api/companies/featured` - Featured companies
- `GET /api/companies/:id` - Single company details
- `GET /api/cities` - Available cities
- `GET /api/domains` - Available domains

## Development
- Frontend: `npm run dev` (port 5000)
- Backend: `node server/index.js` (port 3001)

## Recent Changes
- Fixed DOM nesting warnings by removing nested `<a>` tags inside wouter `<Link>` components
- Updated HomePage, CompanyCard, and CompanyDetailPage link patterns

## Design Notes
- TailwindCSS v4 uses `@import "tailwindcss"` syntax (not `@tailwind` directives)
- Custom color theme defined in `src/index.css` using `@theme` directive
- Wouter `<Link>` component renders as anchor - pass className directly to Link, no nested `<a>` tags
