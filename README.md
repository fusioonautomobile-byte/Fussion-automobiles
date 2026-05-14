# Fussion Automobiles - Used Car Dealership Website

A complete professional used car dealership website with admin panel, featuring car listings, search functionality, WhatsApp integration, EMI calculator, and more.

## Features

### Customer Features
- **Premium Home Page** with featured cars slider
- **Advanced Search** by brand, model, price, fuel type, transmission, and year
- **Detailed Car Listings** with filters and sorting
- **Car Detail Pages** with image galleries, specifications, and features
- **WhatsApp Integration** for instant inquiries
- **EMI Calculator** to estimate monthly payments
- **Test Drive Booking** system
- **Contact Form** with inquiry management
- **Mobile Responsive** design
- **Google Maps** integration

### Admin Panel Features
- **Secure Login** with JWT authentication
- **Car Management** - Add, edit, delete cars
- **Image Upload** with multiple image support
- **Inventory Status** tracking (Available, Sold, Reserved)
- **Featured Cars** management
- **Customer Inquiries** dashboard
- **Visitor Analytics** with page views and popular cars
- **Contact Details** management

## Technology Stack

### Frontend
- React 18
- React Router DOM
- TailwindCSS
- Lucide Icons
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer for file uploads

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fussion-automobiles
JWT_SECRET=your_jwt_secret_key_here
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

4. Initialize the admin account:
```bash
# Run this once to create the admin user
# You can do this via Postman or curl
POST http://localhost:5000/api/admin/initialize
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

### Admin Login
1. Go to `http://localhost:5173/admin/login`
2. Login with credentials:
   - Username: `admin`
   - Password: `admin123`
3. Access the dashboard to manage cars and view analytics

### Adding Cars
1. Login to admin panel
2. Click "Add Car"
3. Fill in car details
4. Upload images (up to 10 images)
5. Click "Add Car"

### Managing Inquiries
1. Login to admin panel
2. Go to "Inquiries" tab
3. View all customer inquiries
4. Delete or mark as contacted

## Project Structure

```
fussion-automobiles/
├── backend/
│   ├── models/          # MongoDB models
│   │   ├── Car.js
│   │   ├── Inquiry.js
│   │   ├── Analytics.js
│   │   └── Admin.js
│   ├── routes/          # API routes
│   │   ├── cars.js
│   │   ├── inquiries.js
│   │   ├── admin.js
│   │   └── analytics.js
│   ├── uploads/         # Uploaded images
│   ├── server.js        # Main server file
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── EMICalculator.jsx
│   │   │   └── TestDriveBooking.jsx
│   │   ├── pages/       # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── CarListing.jsx
│   │   │   ├── CarDetail.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── admin/
│   │   │       ├── AdminLogin.jsx
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── AddCar.jsx
│   │   │       └── EditCar.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## API Endpoints

### Cars
- `GET /api/cars` - Get all cars with filters
- `GET /api/cars/featured` - Get featured cars
- `GET /api/cars/:id` - Get single car
- `POST /api/cars` - Add new car (Admin)
- `PUT /api/cars/:id` - Update car (Admin)
- `DELETE /api/cars/:id` - Delete car (Admin)

### Inquiries
- `GET /api/inquiries` - Get all inquiries (Admin)
- `POST /api/inquiries` - Submit inquiry
- `PUT /api/inquiries/:id` - Update inquiry (Admin)
- `DELETE /api/inquiries/:id` - Delete inquiry (Admin)

### Admin
- `POST /api/admin/login` - Admin login
- `POST /api/admin/initialize` - Initialize admin
- `GET /api/admin/profile` - Get admin profile
- `PUT /api/admin/profile` - Update admin profile

### Analytics
- `GET /api/analytics` - Get analytics data
- `GET /api/analytics/summary` - Get dashboard summary
- `POST /api/analytics/visitor` - Record visitor
- `POST /api/analytics/pageview` - Record page view

## Customization

### Update Contact Details
Edit the contact details in:
- Frontend: `src/components/Footer.jsx`
- Frontend: `src/components/Navbar.jsx`
- Frontend: `src/pages/Contact.jsx`

### Update WhatsApp Number
Replace `919876543210` with your WhatsApp number in all files.

### Update Google Maps
Replace the Google Maps embed URL in `src/pages/Contact.jsx` with your location.

### Change Colors
Edit the color scheme in `frontend/tailwind.config.js` under the `theme.extend.colors` section.

## Deployment

### Backend Deployment
1. Deploy to a hosting service like Heroku, Railway, or DigitalOcean
2. Set environment variables in the hosting platform
3. Ensure MongoDB is accessible (use MongoDB Atlas for cloud database)

### Frontend Deployment
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to Vercel, Netlify, or any static hosting service
3. Update the API URL in production build

## Security Notes

- Change the default admin password after first login
- Use strong JWT_SECRET in production
- Enable HTTPS in production
- Implement rate limiting for API endpoints
- Add input validation and sanitization

## Support

For issues or questions, please contact the development team.

## License

This project is proprietary software for Fussion Automobiles.
