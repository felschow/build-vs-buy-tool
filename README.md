# Build vs Buy Assessment Tool

An AI-assisted web application for Provectus consultants to perform Build vs Buy assessments interactively. The tool provides automated scoring, AI-generated recommendations, executive visualizations, and comprehensive reporting.

## Features

- **Interactive Assessment**: Score capabilities across 5 key dimensions with customizable weights
- **Automated Recommendations**: Get Build/Buy/Hybrid recommendations based on weighted scoring
- **Executive Visualizations**: 2x2 matrix, radar charts, and score breakdowns
- **Comprehensive Reporting**: Export to PDF, Word, Excel, and Image formats
- **Analytics Dashboard**: Track assessment trends, consultant activity, and key metrics
- **Sample Templates**: Pre-built examples to guide assessment creation

## Tech Stack

### Frontend
- React 18+ with TypeScript
- Tailwind CSS for styling
- Recharts for visualizations
- React Router v6 for routing
- Lucide React for icons

### Backend
- Node.js 18+ with Express.js
- SQLite database (with upgrade path to PostgreSQL)
- Better-sqlite3 for synchronous database operations

### Export Libraries
- jsPDF + html2canvas for PDF export
- docx for Word export
- xlsx for Excel export

## Installation

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Setup

1. Clone the repository and navigate to the project directory

2. Install all dependencies (root, client, and server):
```bash
npm run install:all
```

## Development

Start both client and server in development mode:
```bash
npm run dev
```

This will start:
- Client (React): http://localhost:5173
- Server (Express): http://localhost:3001

### Individual Commands

Start only the client:
```bash
npm run dev:client
```

Start only the server:
```bash
npm run dev:server
```

## Production Build

Build the React application:
```bash
npm run build
```

Start the production server:
```bash
npm run start
```

## Project Structure

```
build-vs-buy-tool/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts for state management
│   │   ├── services/      # API and export services
│   │   ├── types/         # TypeScript type definitions
│   │   └── utils/         # Utility functions and constants
│   └── package.json
├── server/                 # Express backend application
│   ├── src/
│   │   ├── routes/        # API route handlers
│   │   ├── db/            # Database schema and seeds
│   │   ├── services/      # Business logic services
│   │   └── middleware/    # Express middleware
│   └── package.json
└── package.json           # Root package with scripts
```

## API Endpoints

### Assessments
- `POST /api/assessments` - Create new assessment
- `GET /api/assessments` - Get all assessments (with filters)
- `GET /api/assessments/:id` - Get assessment by ID
- `PUT /api/assessments/:id` - Update assessment
- `DELETE /api/assessments/:id` - Delete assessment

### Analytics
- `GET /api/analytics` - Get analytics dashboard data

### Samples
- `GET /api/samples` - Get sample/template assessments

## Scoring Methodology

### Dimensions (Default Weights)
1. **Strategic Fit** (30%) - Alignment with core competencies and strategic objectives
2. **Cost Efficiency** (20%) - Total cost of ownership comparison
3. **Governance Fit** (15%) - Control over data governance and compliance
4. **Integration Complexity** (15%) - Technical integration difficulty
5. **Time-to-Market** (20%) - Speed of capability delivery

### Recommendation Thresholds
- **Buy**: Weighted score < 2.5
- **Hybrid**: Weighted score 2.5 - 3.5
- **Build**: Weighted score > 3.5

## Usage Guide

### Creating an Assessment

1. Click "New Assessment" from the dashboard
2. Enter client name and consultant name
3. Score each dimension (1-5 scale) with optional rationale
4. Optionally adjust dimension weights (must sum to 100%)
5. Submit to get automated recommendation

### Viewing Results

Results page displays:
- Clear Build/Buy/Hybrid recommendation
- AI-generated rationale explaining the recommendation
- Visual score breakdown table
- 2x2 matrix positioning
- Radar chart showing all dimension scores
- Recommended next steps

### Exporting Reports

Export assessment reports in multiple formats:
- **PDF**: Full executive summary with visualizations
- **Word**: Editable document with all sections
- **Excel**: Structured data sheets for analysis
- **Image**: High-quality PNG of the report

### Analytics Dashboard

Track performance across assessments:
- Total assessments and trends
- Consultant activity leaderboard
- Recommendation distribution
- Average scores by dimension
- Assessment timeline

## Troubleshooting

### Common Issues

**Port already in use**
- Change the port in `server/src/server.ts` (default: 3001)
- Change the Vite port in `client/vite.config.ts` (default: 5173)

**Database errors**
- Delete `server/assessments.db` and restart server to recreate
- Check file permissions in the server directory

**Build errors**
- Clear node_modules: `rm -rf node_modules client/node_modules server/node_modules`
- Reinstall: `npm run install:all`

## Database Migration

To upgrade from SQLite to PostgreSQL:
1. Export data: Use provided migration script (coming soon)
2. Update database config in `server/src/db/database.ts`
3. Install pg: `cd server && npm install pg`
4. Update connection logic for PostgreSQL
5. Import data to new database

## Contributing

This is an internal Provectus tool. For questions or feature requests, please contact the development team.

## License

MIT License - Copyright (c) 2025 Provectus

---

**Generated for Provectus Build vs Buy Assessment Tool**
