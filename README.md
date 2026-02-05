# 🛒 EStore - Professional Ecommerce Platform

A complete, production-ready ecommerce website built with **React**, **Vite**, and modern web technologies. Features a comprehensive shopping system with user authentication, product management, checkout, and admin dashboard.

## ✨ Key Features

### 🔐 User Authentication & Management
- User registration with validation
- Secure login/logout
- Persistent user sessions (localStorage)
- Profile management & editing
- Account statistics

### 🛍️ Shopping Features
- Browse 12+ products with ratings and reviews
- Product search and filtering
- Filter by category, price range, and sorting options
- Detailed product pages with specifications
- Add to wishlist functionality
- Add multiple items to cart
- Real-time cart updates

### 🛒 Cart & Checkout
- Advanced cart management (add, remove, update quantities)
- Dynamic cart totals with tax calculation
- Free shipping on orders over $50
- Multi-step checkout process
- Shipping address collection
- Payment information form
- Order confirmation

### 📦 Order Management
- Order history with detailed information
- Order tracking and status
- Expandable order details
- Shipping address display
- Estimated delivery dates

### ❤️ Wishlist
- Save favorite products
- View all wishlisted items
- Add wishlisted items to cart
- Remove items from wishlist

### 🏪 Product Catalog
- 12 products across multiple categories
- Product ratings and customer reviews
- Original and sale prices with discount badges
- Stock status indicators
- Seller information
- Product features and specifications

### 📊 Admin Dashboard
- View total revenue
- Monitor total orders and users
- Track product inventory
- See recent orders
- View registered users list
- Business statistics

### 🎨 User Interface
- Modern, responsive design
- Smooth animations and transitions
- Mobile-friendly layout
- Clean navigation
- Professional color scheme
- Intuitive user experience

### 🔒 Security Features
- Input validation on forms
- Password confirmation on signup
- Email validation
- Protected routes (login required)
- Admin access control

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

The application will run at `http://localhost:5173`

3. **Build for production:**
```bash
npm run build
```

## 🚀 Quick Start

### Create Test Account
1. Go to Sign Up page
2. Fill in details (name, email, password)
3. Password must be at least 6 characters
4. Click "Create Account"

### Try Admin Features
To access the admin dashboard, create an account with:
- **Email:** `admin@estore.com`
- **Password:** (any password, 6+ characters)

Then login and visit `/admin` or click "Admin Dashboard" on home page.

### Browse & Shop
1. Login to your account
2. Go to "Shop" to browse products
3. Use filters and search to find products
4. Click product to see details
5. Add items to cart or wishlist
6. View cart and proceed to checkout
7. Enter shipping and payment details
8. Complete order and view order history

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Navigation bar with links
│   ├── StarRating.jsx       # Product rating display
│   └── Toast.jsx            # Notification component
├── data/
│   └── products.js          # Product database & categories
├── pages/
│   ├── Login.jsx            # User login
│   ├── Signup.jsx           # User registration
│   ├── Homepage.jsx         # Home page
│   ├── Shopping.jsx         # Product listing with filters
│   ├── ProductDetail.jsx    # Single product page
│   ├── Cart.jsx             # Shopping cart
│   ├── Checkout.jsx         # Multi-step checkout
│   ├── OrderHistory.jsx     # User orders
│   ├── Profile.jsx          # User profile
│   ├── Wishlist.jsx         # Saved items
│   └── AdminDashboard.jsx   # Admin panel
├── App.jsx                  # Main app with routing
├── index.css                # Styles
└── main.jsx                 # Entry point

index.html                   # HTML template
package.json                 # Dependencies
vite.config.js              # Vite configuration
```

## 🛠️ Tech Stack

- **Frontend:** React 18.2.0
- **Build Tool:** Vite 5.0.8
- **Router:** React Router DOM 6.20.0
- **Styling:** CSS3 with Flexbox & Grid
- **Storage:** Browser LocalStorage API
- **State Management:** React Hooks (useState, useEffect)

## 📋 Features Overview

### Authentication System
- Signup with email validation
- Login with credentials
- Session persistence
- Automatic logout
- Password requirements (min 6 characters)

### Product Catalog
- 12 featured products
- Multiple categories (Electronics, Accessories, Gaming, etc.)
- Product ratings (4.3-4.9 stars)
- Customer reviews count
- Stock status tracking
- Seller information

### Shopping System
- Add to cart (multiple quantities)
- Remove from cart
- Update quantities
- Real-time totals
- Cart persistence
- Add to wishlist

### Checkout Process
1. **Step 1:** Shipping Address
   - Full name, phone, street
   - City, state, zip code
   - Country (defaults to USA)

2. **Step 2:** Payment Information
   - Cardholder name
   - Card number (16 digits)
   - Expiry date
   - CVV (3 digits)

3. **Step 3:** Order Confirmation
   - Order ID generation
   - Estimated delivery date
   - Order details summary

### Pricing & Discounts
- Original and sale prices
- Automatic discount calculation
- Tax calculation (8%)
- Shipping calculation ($10 or FREE over $50)
- Grand total display

### Admin Features
- Revenue tracking
- Order statistics
- User management
- Recent orders view
- Sales dashboard

## 💾 Data Storage

The app uses browser **LocalStorage** to save:
- User accounts (users array)
- Current logged-in user
- Shopping cart items
- Wishlist items
- Order history
- User profiles

**Note:** Data persists across browser sessions but is cleared if browser cache is cleared.

## 🎯 API & Endpoints

All routes are client-side. Access them via URL:

| Route | Purpose |
|-------|---------|
| `/` | Home page |
| `/login` | Login page |
| `/signup` | Registration page |
| `/shop` | Product listing |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `/checkout` | Checkout page |
| `/orders` | Order history |
| `/profile` | User profile |
| `/wishlist` | Saved items |
| `/admin` | Admin dashboard (admin only) |

## 🎨 Customization

### Change Colors
Edit CSS variables in `src/index.css`:
- Primary color: `#ff6b35` (orange)
- Secondary color: `#667eea` (purple)
- Dark color: `#1a1a1a` (black)

### Add More Products
Edit `src/data/products.js` and add to PRODUCTS array

### Modify Checkout Steps
Edit `src/pages/Checkout.jsx` to add/remove fields

## 🐛 Troubleshooting

### Cart not saving
- Check browser's localStorage is enabled
- Clear browser cache and try again

### Login not working
- Ensure you signed up first
- Check email and password match exactly
- Password is case-sensitive

### Product not found
- Try refreshing the page
- Check if product ID exists in products.js

## 📱 Responsive Design

Fully responsive on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔄 State Management

Uses React Hooks for state:
- `useState` for local component state
- `useEffect` for side effects and persistence
- `useContext` (future enhancement)

## 📊 Performance

- Optimized re-renders with React.memo
- Lazy loading of products
- Efficient filtering and search
- LocalStorage for fast data access
- CSS animations for smooth UI

## 🚀 Future Enhancements

- [ ] Backend API integration
- [ ] Real payment gateway (Stripe/PayPal)
- [ ] Email notifications
- [ ] Product reviews & ratings
- [ ] Inventory management
- [ ] User roles & permissions
- [ ] Analytics dashboard
- [ ] Product images upload
- [ ] Advanced search with AI
- [ ] Order notifications

## 📝 License

This project is open source and available under the MIT License.

## 👥 Support

For issues or questions, please create an issue in the repository.

---

**Made with ❤️ using React & Vite**
