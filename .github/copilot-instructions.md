# Computer Parts E-Commerce Platform - Setup Instructions

## Project Overview
A full-stack e-commerce website for computer parts with React frontend, Node.js backend, and MongoDB database.

## Prerequisites
- Node.js 16+ and npm
- MongoDB 4.4+ (local installation or MongoDB Atlas account)

## Installation & Setup

### 1. Install Dependencies
All project dependencies have been installed via npm workspaces. If needed, reinstall:
```bash
npm install
```

### 2. MongoDB Setup

#### Option A: Local MongoDB
```bash
# Windows: Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
# Start MongoDB service:
mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Copy connection string
4. Update `.env` file with your connection string

### 3. Server Configuration
Edit `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/computer-parts
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

### 4. Seed Database (Optional)
```bash
npm run seed --workspace=server
```

This populates the database with 15 sample computer parts across different categories.

## Running the Application

### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```
This runs both servers concurrently:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Frontend Only
```bash
npm run client
```
Runs on http://localhost:5173

### Backend Only
```bash
npm run server
```
Runs on http://localhost:5000

## Testing the Application

### Create Demo Account
1. Go to http://localhost:5173
2. Click "Register"
3. Enter credentials:
   - Name: Demo User
   - Email: demo@example.com
   - Password: demo123

### Test Admin Features
1. Login with admin account (create one during registration)
2. Navigate to Admin Dashboard (top right menu)
3. View statistics and recent orders

### Test Shopping Flow
1. Browse Products (http://localhost:5173/products)
2. Use filters: Category, Search, Sort
3. Click "View Details" on any product
4. Add to cart
5. Proceed to checkout
6. Confirm order

## API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products?search=&category=&sort=&page=1&limit=12` - List products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PATCH /api/orders/:id/status` - Update order status

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/orders?page=1&limit=10` - All orders
- `GET /api/admin/users` - All users

## Project Structure

```
.
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── context/       # Auth & Cart context
│   │   ├── utils/         # API utilities
│   │   ├── App.tsx        # Main app
│   │   └── main.tsx       # Entry point
│   ├── index.html         # HTML template
│   ├── vite.config.ts     # Vite configuration
│   └── package.json
│
├── server/                # Node.js backend
│   ├── src/
│   │   ├── models/        # MongoDB schemas
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth & error handling
│   │   ├── server.ts      # Express app
│   │   └── seed.ts        # Database seeder
│   ├── tsconfig.json
│   └── package.json
│
├── package.json           # Root monorepo config
└── README.md             # Project documentation
```

## Features Implemented

✅ **Product Catalog**
- Browse 15+ computer parts (CPUs, GPUs, RAM, SSDs, etc.)
- Search by name and description
- Filter by category
- Sort by price and rating
- Pagination (12 items per page)

✅ **Shopping Cart**
- Persistent cart (stored in localStorage)
- Add/remove items
- Adjust quantities
- Calculate totals with tax

✅ **User Accounts**
- User registration and login
- JWT authentication
- User profile management
- Address information storage

✅ **Orders**
- Create and manage orders
- Order status tracking
- Order history viewing
- Automatic inventory management

✅ **Admin Dashboard**
- View statistics (products, users, orders, revenue)
- See recent orders
- Product management (create, edit, delete)
- User management

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running or update MONGODB_URI with correct connection string

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change PORT in `.env` or kill the process using the port

### Module Not Found Errors
```
Cannot find module 'express'
```
**Solution:** Run `npm install` in the root directory

### Build Errors
```
npm run build
```
This will compile and show any TypeScript errors

## Production Deployment

### Build for Production
```bash
npm run build
```

This creates:
- `server/dist/` - Compiled backend
- `client/dist/` - Compiled frontend

### Environment Variables for Production
Set these before deploying:
```
NODE_ENV=production
JWT_SECRET=<strong-secret-key>
MONGODB_URI=<production-mongodb-uri>
PORT=<your-port>
```

## Development Notes

- Hot reload is enabled in both frontend and backend during development
- Mock admin account can be created for testing admin features
- Sample product data available via seed script
- TypeScript used for type safety in both frontend and backend
- TailwindCSS for responsive UI styling

## Next Steps for Customization

1. **Product Images**: Add image URLs to products or implement image upload
2. **Payment Integration**: Add Stripe/PayPal integration
3. **Email Notifications**: Add order confirmation emails
4. **Advanced Search**: Implement Elasticsearch
5. **Reviews & Ratings**: Add user review system
6. **Wishlist**: Add user wishlist feature
7. **Analytics**: Add Google Analytics and custom tracking

## Support & Issues

For issues or questions, check:
- Console logs (browser DevTools for frontend)
- Terminal output for backend errors
- MongoDB connection status
- Environment variables configuration
