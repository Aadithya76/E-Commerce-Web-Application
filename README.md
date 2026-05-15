# E-Commerce Web Application

A full-stack e-commerce platform built with React, Node.js/Express, and MongoDB. Features JWT authentication, role-based access control, shopping cart, order management, and an admin dashboard.

## 🚀 Features

### Authentication & Authorization
- JWT-based authentication with secure password hashing (bcrypt)
- Role-based access control (User/Admin)
- Protected routes and API endpoints

### Product Management
- Browse products by category (Electronics, Clothing, Books)
- Admin product CRUD operations
- Real-time stock management

### Shopping Cart
- Add/remove products from cart
- Update quantities
- Persistent cart using localStorage
- Cart drawer with summary

### Orders & Checkout
- Secure checkout process
- Order history tracking
- Admin order status management (Pending → Processing → Shipped → Delivered)
- Real-time order updates

### Admin Panel
- Product management (create, read, update, delete)
- Order management with status tracking
- Sales dashboard
- Responsive design for mobile and desktop

## 📋 Tech Stack

### Frontend
- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Request validation

## 📁 Project Structure

```
ecommerce/
├── client/                          # React frontend
│   ├── public/
│   │   └── index.html              # HTML entry point
│   ├── src/
│   │   ├── components/             # Reusable components
│   │   │   ├── Navbar.js
│   │   │   ├── ProductCard.js
│   │   │   └── CartDrawer.js
│   │   ├── pages/                  # Page components
│   │   │   ├── Home.js
│   │   │   ├── Shop.js
│   │   │   ├── Checkout.js
│   │   │   ├── Dashboard.js
│   │   │   ├── AdminPanel.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── context/                # React Context
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── api/                    # API integration
│   │   │   ├── axios.js
│   │   │   └── endpoints.js
│   │   ├── App.js                  # Main app component
│   │   ├── index.js                # React DOM render
│   │   └── index.css               # Global styles
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── server/                         # Express backend
│   ├── models/                     # Database models
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/                     # API routes
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   └── users.js
│   ├── controllers/                # Route handlers
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── middleware/                 # Custom middleware
│   │   ├── auth.js                 # JWT verification
│   │   └── role.js                 # Role-based access
│   ├── server.js                   # Server entry point
│   ├── seed.js                     # Database seeding script
│   ├── package.json
│   └── .env.example
│
└── .gitignore
```

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user, get JWT token |

### Products
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | Get all products (filter by category) | ✗ |
| GET | `/api/products/:id` | Get product by ID | ✗ |
| POST | `/api/products` | Create new product | ✓ Admin |
| PUT | `/api/products/:id` | Update product | ✓ Admin |
| DELETE | `/api/products/:id` | Delete product | ✓ Admin |

### Orders
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/orders` | Create order | ✓ User |
| GET | `/api/orders/my` | Get user's orders | ✓ User |
| GET | `/api/orders` | Get all orders | ✓ Admin |
| GET | `/api/orders/:id` | Get order by ID | ✓ User/Admin |
| PUT | `/api/orders/:id/status` | Update order status | ✓ Admin |

### Users
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/users/profile` | Get user profile | ✓ User |
| PUT | `/api/users/profile` | Update user profile | ✓ User |

## 🛠 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file from `.env.example`:**
   ```bash
   cp .env.example .env
   ```

4. **Update `.env` with your configuration:**
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_key_here
   CLIENT_URL=http://localhost:3000
   ```

5. **Seed the database:**
   ```bash
   npm run seed
   ```

6. **Start the server:**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

## 🚀 Running the Project in 3 Commands

### Terminal 1 - Backend
```bash
cd server && npm run dev
```

### Terminal 2 - Frontend
```bash
cd client && npm start
```

### Terminal 3 - Database (if using local MongoDB)
```bash
mongod
```

After these commands, open `http://localhost:3000` in your browser.

## 👥 Demo Credentials

After running the seed script, use these credentials:

### Admin Account
- **Email:** admin@shop.com
- **Password:** admin123

### Regular User Account
- **Email:** user@shop.com
- **Password:** user123

## 🎨 Design System

- **Color Scheme:** Indigo (#6366F1) accent with clean white backgrounds
- **Typography:** Inter font from Google Fonts
- **Components:** Rounded corners (rounded-2xl), shadow effects for depth
- **Responsive:** Mobile-first design with Tailwind breakpoints (sm, md, lg)

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Role-based access control
- Protected API routes
- Environment variables for sensitive data
- Request validation with express-validator

## 📦 Database Models

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  createdAt: Date
}
```

### Product Schema
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String (Electronics/Clothing/Books),
  image: String (URL),
  stock: Number,
  createdAt: Date
}
```

### Order Schema
```javascript
{
  userId: ObjectId (ref: User),
  items: [
    {
      productId: ObjectId,
      name: String,
      price: Number,
      quantity: Number,
      image: String
    }
  ],
  totalAmount: Number,
  status: String (pending/processing/shipped/delivered),
  shippingAddress: {
    name: String,
    email: String,
    phone: String,
    address: String
  },
  createdAt: Date
}
```

## 🐛 Troubleshooting

### Port Already in Use
Change the port in server `.env` file or kill the process using the port:
```bash
# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Error
Ensure MongoDB is running:
```bash
# Local MongoDB
mongod

# Or update MONGO_URI in .env to MongoDB Atlas connection string
```

### CORS Error
Make sure `CLIENT_URL` in server `.env` matches your frontend URL (usually `http://localhost:3000`)

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a comprehensive full-stack e-commerce platform with production-ready code.
