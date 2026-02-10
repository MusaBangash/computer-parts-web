## Computer Parts Store - Server

Node.js/Express backend API.

### Features
- RESTful API endpoints
- User authentication with JWT
- Product management
- Order processing
- Admin dashboard endpoints
- MongoDB integration

### Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run seed` - Seed database with sample products

### API Routes
- `/api/auth` - Authentication endpoints
- `/api/products` - Product management
- `/api/orders` - Order management
- `/api/admin` - Admin endpoints

### Environment Variables
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `NODE_ENV` - Environment (development/production)

### Database Models
- User (for authentication and profiles)
- Product (computer parts catalog)
- Order (customer orders)
