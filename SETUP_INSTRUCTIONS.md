# Fussion Automobiles - Setup Instructions

## 🚗 Website & Admin Panel Setup Guide

### System Requirements
- Node.js v14+ installed
- MongoDB running locally (or update .env with MongoDB Atlas URI)
- npm or yarn package manager

---

## 📋 Step 1: Install Dependencies

### Backend Dependencies
```bash
cd backend
npm install
```

### Frontend Dependencies
```bash
cd ../frontend
npm install
npm run dev
```

---

## 🔧 Step 2: Configure Environment Variables

### Backend Configuration
The `.env` file in the backend folder contains:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fussion-automobiles
JWT_SECRET=fussion_automobiles_secret_key_2024
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

**If using MongoDB Atlas**, update `MONGODB_URI` with your connection string.

---

## 🚀 Step 3: Run the Application

### Option A: Run Backend & Frontend in Separate Terminals

**Terminal 1 - Backend Server:**
```bash
cd backend
npm run dev
```
✅ Backend runs on: **http://localhost:5000**

**Terminal 2 - Frontend Website:**
```bash
cd frontend
npm run dev
```
✅ Frontend runs on: **http://localhost:5173**

---

## 🌐 Access Your Website & Admin Panel

### Customer Website
- **URL**: http://localhost:5173
- **Features**: Browse cars, search, contact form, EMI calculator, test drive booking

### Admin Panel
- **URL**: http://localhost:5173/admin/login
- **Username**: `admin`
- **Password**: `admin123`
- **Features**: Add cars, manage inventory, view inquiries, analytics

---

## 📱 Admin Panel Features

1. **Add New Car**
   - Go to: `/admin/dashboard` → Click "Add Car"
   - Upload multiple photos
   - Fill car details (brand, model, price, etc.)
   - Set availability status

2. **Edit/Delete Cars**
   - View all cars in inventory
   - Click edit to modify details
   - Remove sold cars

3. **View Inquiries**
   - See all customer inquiries
   - Contact customer details

4. **Analytics Dashboard**
   - Total visitors
   - Popular cars
   - Inquiry statistics

---

## 📞 Company Contact Details (Already Configured)

- **Phone**: +91 83688 57101
- **WhatsApp**: +91 90970 37368
- **Email**: fussionautomobiles@gmail.com
- **Address**: Parol Restaurant, Nayasarai Ring Road

---

## 🛠️ Troubleshooting

### MongoDB Connection Failed
- Make sure MongoDB is running: `mongod`
- Or update `MONGODB_URI` in `.env` with Atlas connection string

### Port Already in Use
- Change PORT in backend `.env` (e.g., `PORT=5001`)
- Change Vite port in `frontend/vite.config.js` if needed

### Modules Not Found
- Delete `node_modules` folder
- Run `npm install` again

---

## 📦 Production Build

### Build Frontend
```bash
cd frontend
npm run build
```
Creates optimized build in `frontend/dist`

### Deploy Frontend
Use Netlify or Vercel for the frontend.
- Build command: `npm run build`
- Publish directory: `frontend/dist`
- Set `VITE_API_URL` in production to your backend URL

### Deploy Backend
Use Render, Railway, or similar for the backend.
- Start command: `npm run dev` (or `npm start` for production)
- Environment variables:
  - `PORT`
  - `MONGODB_URI`
  - `JWT_SECRET`
  - `ADMIN_USERNAME`
  - `ADMIN_PASSWORD`
  - `CONTACT_PHONE`
  - `WHATSAPP_NUMBER`
  - `CONTACT_EMAIL`
  - `CONTACT_ADDRESS`

### Production API URL
In production, set the frontend backend URL in `frontend/.env.production`:
```
VITE_API_URL=https://your-backend-domain.com
```

If your frontend and backend are served from the same domain, leave `VITE_API_URL` blank and use relative `/api` routes.

---

## ✨ Next Steps

1. Add your car inventory through admin panel
2. Customize colors & branding in `frontend/src/` (if needed)
3. Upload car photos
4. Monitor customer inquiries
5. Check analytics dashboard

Happy selling! 🚗
