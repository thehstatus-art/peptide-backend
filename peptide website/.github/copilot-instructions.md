## Project Overview
- Full-stack e-commerce platform for research peptides
- React frontend with modern UI components
- Node.js/Express backend with REST API
- MongoDB database for products and orders
- Stripe payment integration
- User authentication with JWT
- Admin panel for product management

## Key Technologies
- Frontend: React, Redux, Tailwind CSS
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB
- Authentication: JWT
- Payments: Stripe API
- Deployment: Ready for Vercel/Heroku

## Development Workflow
1. Start backend server: `npm run dev` (from server directory)
2. Start frontend dev server: `npm start` (from client directory)
3. API runs on http://localhost:5000
4. Frontend runs on http://localhost:3000

## Important Notes
- Never commit .env files - use .env.example as template
- All API endpoints require authentication except public product listing
- Admin routes require admin role verification
- Database connection requires MongoDB URI in .env

