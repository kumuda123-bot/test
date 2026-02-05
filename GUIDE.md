# 📚 Complete EStore Usage Guide

## 🎯 What Has Been Built

You now have a **complete, professional ecommerce website** with the following features:

### 1. User System
- ✅ Registration with validation
- ✅ Login/Logout functionality
- ✅ User profiles with editing
- ✅ Session persistence
- ✅ Admin access control

### 2. Shopping System
- ✅ 12 products with detailed information
- ✅ Product search functionality
- ✅ Filter by category and price
- ✅ Sort by price, rating, popularity
- ✅ Product detail pages
- ✅ Product ratings and reviews

### 3. Cart & Wishlist
- ✅ Add/remove items from cart
- ✅ Update quantities
- ✅ Add to wishlist
- ✅ Remove from wishlist
- ✅ Real-time cart totals

### 4. Checkout System
- ✅ Multi-step checkout (address → payment → confirmation)
- ✅ Shipping address form
- ✅ Payment information collection
- ✅ Tax calculation (8%)
- ✅ Shipping calculation (free over $50)
- ✅ Order confirmation

### 5. Order Management
- ✅ Order history view
- ✅ Expandable order details
- ✅ Delivery tracking
- ✅ Order status display

### 6. Admin Features
- ✅ Admin dashboard
- ✅ Revenue tracking
- ✅ Order statistics
- ✅ User management
- ✅ Recent orders view

---

## 🚀 Getting Started

### Step 1: Ensure Dev Server is Running
```bash
# The dev server should already be running at http://localhost:5173/
```

### Step 2: Access the Application
Open your browser and go to: `http://localhost:5173/`

### Step 3: Create a Test Account

**Option A: Create Your Own Account**
1. Click "Sign Up"
2. Fill in:
   - Full Name: (any name)
   - Email: (any email)
   - Password: (min 6 characters)
3. Click "Create Account"

**Option B: Use Admin Account**
1. Click "Sign Up"
2. Fill in:
   - Full Name: Admin
   - Email: `admin@estore.com`
   - Password: `admin123` (or any 6+ character password)
3. Click "Create Account"
4. Login with this account to access admin dashboard

### Step 4: Start Shopping
1. Click "Start Shopping" on home page
2. Browse products using filters
3. Click product name to see details
4. Add to cart or wishlist
5. Go to cart and proceed to checkout

---

## 📋 Feature Walkthrough

### Shopping & Browsing
**Path:** Home → Shop

Features:
- **Search:** Type product name in search box
- **Filter by Category:** Select from electronics, accessories, gaming, etc.
- **Filter by Price:** Use price range slider ($0-$300)
- **Sort:** Choose popular, newest, price (low/high), or highest rated
- **View Product:** Click product name to see full details
- **Add to Cart:** Click "Add to Cart" button
- **Add to Wishlist:** Click heart icon on product detail page

### Product Details
**Path:** Shop → Click Product

Shows:
- Product name and rating
- Price (original and sale)
- Discount percentage
- In-stock status
- Product description
- Key features list
- Seller information
- Add to cart button
- Wishlist button

### Shopping Cart
**Path:** Home → Cart (or link in navbar)

Features:
- View all items in cart
- Adjust quantities (+ and - buttons)
- Remove items
- See subtotal, tax, shipping
- Free shipping notification (over $50)
- Proceed to checkout button

### Checkout
**Path:** Cart → Checkout

3-Step Process:

**Step 1: Shipping Address**
- Full name, phone
- Street address
- City, state, zip
- Country (defaults to USA)
- Button: "Continue to Payment"

**Step 2: Payment Information**
- Cardholder name
- Card number (16 digits)
- Expiry date (MM/YY)
- CVV (3 digits)
- Button: "Place Order"

**Step 3: Order Confirmation**
- Order ID generated
- Estimated delivery date
- View order details link

### Order History
**Path:** Navbar → Orders

Features:
- List of all orders
- Order ID, date, total
- Status indicator
- Click to expand order details
- Shipping address
- Estimated delivery
- Order items with prices

### Wishlist
**Path:** Navbar → Wishlist

Features:
- View all saved products
- Add to cart from wishlist
- Remove from wishlist
- See product prices and ratings

### Profile Management
**Path:** Navbar → Profile

Features:
- View profile information
- Edit profile (name, phone, address, city, state)
- View account statistics:
  - Total orders
  - Member since date
  - Account status
  - Wishlist items count
- Logout button

### Admin Dashboard
**Path:** Home → Admin Dashboard (if admin account)
**Or:** Direct URL `/admin`

Shows:
- Total revenue
- Total orders count
- Total products
- Total users
- Recent orders table
- Registered users list

---

## 🛒 Product Catalog

### Available Products (12 total)

| # | Product | Price | Category | Rating |
|---|---------|-------|----------|--------|
| 1 | Wireless Noise-Canceling Headphones | $129.99 | Electronics | 4.8⭐ |
| 2 | Smart Watch Pro | $249.99 | Electronics | 4.6⭐ |
| 3 | Premium Laptop Backpack | $79.99 | Accessories | 4.7⭐ |
| 4 | Fast Charging USB-C Cable | $19.99 | Cables & Chargers | 4.5⭐ |
| 5 | Adjustable Phone Stand | $24.99 | Accessories | 4.4⭐ |
| 6 | 50000mAh Power Bank | $59.99 | Cables & Chargers | 4.7⭐ |
| 7 | Premium Screen Protector Pack | $14.99 | Phone Protection | 4.3⭐ |
| 8 | Mechanical RGB Gaming Keyboard | $129.99 | Gaming | 4.9⭐ |
| 9 | Ultra HD 4K Webcam | $99.99 | Electronics | 4.6⭐ |
| 10 | Wireless Gaming Mouse | $69.99 | Gaming | 4.7⭐ |
| 11 | Premium Desk Lamp LED | $44.99 | Office | 4.5⭐ |
| 12 | Professional Webcam Stand | $34.99 | Office | 4.4⭐ |

---

## 💡 Tips & Tricks

### Shopping Tips
1. **Get Free Shipping:** Add items totaling over $50 to cart
2. **Find Best Deals:** Filter by "Price: Low to High"
3. **See Best Rated:** Sort by "Highest Rated"
4. **Save for Later:** Add items to wishlist before checkout

### Account Tips
1. **Remember Login:** Close and reopen browser - you stay logged in
2. **Clear Data:** Use browser DevTools → Storage → Clear All to reset
3. **Multiple Accounts:** Sign up with different emails to test different users

### Admin Tips
1. **Access Admin Dashboard:** Login as `admin@estore.com`
2. **View Statistics:** Dashboard shows real-time stats
3. **Monitor Orders:** See recent orders in admin panel
4. **Track Users:** View all registered users

---

## 🔧 Customization Guide

### Change Product Prices
**File:** `src/data/products.js`
```javascript
{
  id: 1,
  name: 'Product Name',
  price: 129.99,  // Change this
  originalPrice: 179.99,  // Change this
  // ...
}
```

### Add New Products
**File:** `src/data/products.js`
Add to PRODUCTS array:
```javascript
{
  id: 13,
  name: 'Your Product',
  price: 99.99,
  originalPrice: 149.99,
  emoji: '🎁',
  category: 'Electronics',
  rating: 4.5,
  reviews: 100,
  description: 'Product description',
  features: ['Feature 1', 'Feature 2'],
  inStock: true,
  seller: 'Seller Name'
}
```

### Change Colors
**File:** `src/index.css`
Look for these colors:
```css
#ff6b35  /* Primary Orange */
#667eea  /* Secondary Purple */
#1a1a1a  /* Dark Color */
#4caf50  /* Green (success) */
#f44336  /* Red (danger) */
```

### Modify Checkout Fields
**File:** `src/pages/Checkout.jsx`
Edit the address form fields or add new payment fields as needed.

---

## 🗄️ Data Storage

All data is stored in **browser's LocalStorage**:

### Stored Data:
- `user` - Currently logged-in user
- `users` - All registered users
- `cart` - Shopping cart items
- `wishlist` - Wishlist items
- `orders` - All placed orders

### Clear All Data:
**Browser DevTools:**
1. Press `F12` to open DevTools
2. Go to "Application" tab
3. Click "Storage"
4. Click "Local Storage"
5. Right-click and "Clear All"

---

## 🔐 Security Notes

- ⚠️ **Passwords** are stored in plain text (use only for testing)
- ⚠️ **No real payment processing** (simulated only)
- ⚠️ **No backend validation** (client-side only)
- ✅ **Form validation** prevents invalid data entry

**For Production:**
- Add backend API
- Use secure password hashing
- Implement real payment gateway
- Add server-side validation

---

## 📱 Mobile & Tablet Support

The app works perfectly on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1200px+)

Layout adapts automatically based on screen size.

---

## 🐛 Common Issues & Solutions

### Issue: Cart not saving
**Solution:** 
- Enable localStorage in browser settings
- Clear browser cache (Ctrl+Shift+Del)
- Refresh page

### Issue: Can't login
**Solution:**
- Make sure you signed up first
- Check email and password are correct
- Password is case-sensitive

### Issue: Products not showing
**Solution:**
- Refresh page (Ctrl+R)
- Clear cache and reload
- Check browser console for errors

### Issue: Admin dashboard not showing
**Solution:**
- Login with `admin@estore.com`
- Or create account with that email
- Access via `/admin` route

---

## 📞 Support & Help

If you have issues:
1. Check browser console (F12)
2. Clear browser cache
3. Try in incognito/private mode
4. Refresh the page

---

## ✅ Next Steps

Your ecommerce site is ready! You can now:

1. **Test all features** - Try shopping, checkout, orders
2. **Try admin panel** - Login as admin@estore.com
3. **Customize products** - Edit prices, add new products
4. **Deploy** - Build and host on Vercel, Netlify, etc.
5. **Enhance** - Add backend, real payments, etc.

---

**Happy Shopping! 🎉**
