# Computer Parts E-Commerce Platform

A full-stack e-commerce website for buying and selling computer parts. Built with React frontend, Node.js/Express backend, MongoDB database, and TypeScript.

## Features

- **Product Catalog**: Browse and search computer parts with advanced filtering
- **Shopping Cart**: Add/remove items, manage quantities
- **User Accounts**: Register, login, view order history
- **Admin Dashboard**: Manage products, orders, and inventory
- **Secure Checkout**: User authentication and order management
- **Responsive Design**: Mobile-friendly interface

## Project Structure

```
.
├── client/          # React + TypeScript frontend
├── server/          # Node.js + Express backend
└── README.md        # This file
```

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite (build tool)
- Axios (HTTP client)
- TailwindCSS (styling)

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB (with Mongoose)
- JWT (authentication)
- Bcrypt (password hashing)

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- MongoDB 4.4+ (local or Atlas)

### Installation

1. Install dependencies for both client and server:
```bash
npm install
```

2. Configure environment variables:
   - Create `.env` file in `server/` folder
   - Add MongoDB connection string and JWT secret

3. Start development servers:
```bash
npm run dev
```

This runs both client (http://localhost:5173) and server (http://localhost:5000) concurrently.

### Individual Commands

```bash
# Frontend only
npm run client

# Backend only
npm run server

# Build for production
npm run build

# Start production server
npm start
```

## API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Products
- `GET /api/products` - Get all products with filters
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/orders` - Get all orders (paginated)

## Sample Data

The application includes seed data with popular computer parts (CPUs, GPUs, RAM, SSDs, etc.).

## Development Notes

- Both client and server run in watch mode during development
- Hot reload is enabled for faster development iteration
- Mock authentication available for testing

## Deployment

For production deployment:
1. Set environment variables for production
2. Build both client and server: `npm run build`
3. Deploy server to hosting platform
4. Deploy client static files to CDN or hosting

## License

MIT
