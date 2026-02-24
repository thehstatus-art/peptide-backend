# Research Peptides E-Commerce Platform

A full-stack e-commerce website for selling research peptides with a modern React frontend and Node.js/Express backend.

## Features

- **Product Catalog**: Browse research peptides by category and purity level
- **User Authentication**: Secure login and registration with JWT
- **Shopping Cart**: Add/remove items with real-time updates
- **Secure Checkout**: Stripe payment integration
- **Admin Panel**: Manage products and orders
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS

## Tech Stack

### Frontend
- React 18
- Redux (state management)
- React Router v6
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Stripe API

## Project Structure

```
peptides-website/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   ├── middleware/
│   │   └── auth.js
│   ├── controllers/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── services/
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   ├── .env.example
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## Installation

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Add your configuration:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
NODE_ENV=development
```

4. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Add your configuration:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Development Workflow

1. **Terminal 1** - Start the backend:
```bash
cd server
npm run dev
```

2. **Terminal 2** - Start the frontend:
```bash
cd client
npm start
```

3. The application will open at `http://localhost:3000`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (authenticated)

### Orders
- `GET /api/orders` - Get user orders (authenticated)
- `POST /api/orders` - Create order (authenticated)
- `GET /api/orders/:id` - Get order details (authenticated)

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing
- `STRIPE_SECRET_KEY` - Stripe API secret key
- `NODE_ENV` - Environment (development/production)

### Frontend (.env)
- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key

## Database Models

### User
- email (unique)
- password (hashed)
- firstName
- lastName
- role (user/admin)
- createdAt

### Product
- name
- description
- price
- category
- purity (98%, 99%, 99.5%, 99.9%)
- stock
- image
- specifications
- createdAt

### Order
- userId
- items (array of products)
- totalAmount
- status (pending, paid, shipped, delivered, cancelled)
- stripePaymentId
- shippingAddress
- createdAt

## Next Steps

1. **Set up MongoDB** - Create a cluster on MongoDB Atlas
2. **Configure Stripe** - Add your Stripe API keys
3. **Create routes** - Add API route handlers in server/routes/
4. **Add controllers** - Implement business logic in server/controllers/
5. **Complete pages** - Implement login, checkout, and admin features
6. **Styling** - Customize Tailwind CSS theme

## Deployment

### Backend Deployment (Heroku/Railway)
```bash
# Create a Procfile
echo "web: node server.js" > Procfile

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)
```bash
# Build
npm run build

# Deploy
# Use Vercel CLI: vercel
# Or drag and drop build folder to Netlify
```

## Security Notes

- Never commit `.env` files - use `.env.example` as template
- All API endpoints require authentication except public product listing
- Admin routes require admin role verification
- Passwords are hashed using bcryptjs
- JWT tokens are used for session management

## License

ISC

## Support

For questions or issues, please create an issue in the repository.
