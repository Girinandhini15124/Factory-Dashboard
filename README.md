🧾 Project Name: Green Bridge

🔧 Technologies Used:
<<<<<<< Admin_Frontend

React (with JSX)
Vite
Tailwind CSS
🎯 Objective: Generate a frontend template for an agricultural waste management and product linking platform that connects Farmers and Factories through listings and offers.

✨ Pages to Include:

Home
Login
Register
Farmer Dashboard (/farmer/dashboard)
Factory Dashboard (/factory/dashboard)
Admin Dashboard (/admin/dashboard)
Create Listing
Browse Listings
View Product
Contacted Farmers
Profile Page
📁 Folder Structure: /src ├── components │ ├── Header.jsx │ ├── Footer.jsx │ ├── Sidebar.jsx │ ├── ProductCard.jsx │ ├── OfferModal.jsx │ └── RatingForm.jsx ├── layouts │ ├── MainLayout.jsx // For public pages │ └── DashboardLayout.jsx // For logged-in users ├── pages │ ├── Home.jsx │ ├── Login.jsx │ ├── Register.jsx │ ├── FarmerDashboard.jsx │ ├── FactoryDashboard.jsx │ ├── AdminDashboard.jsx │ ├── CreateListing.jsx │ ├── Listings.jsx │ ├── ProductDetails.jsx │ └── Profile.jsx ├── App.jsx ├── main.jsx └── router.jsx

🎨 UI/UX Style:

Primary Color: Green (#4CAF50)
Secondary: Light Gray (#F3F4F6)
Font: Inter or Roboto
Rounded corners (rounded-2xl), soft shadows (shadow-md)
Dashboard layout uses grid/flexbox
Clean mobile-first design
🧩 Components to Include:

Header.jsx

Logo + Navigation (Home, Listings, About)
Right: Login/Register/Profile Dropdown
Mobile Hamburger Menu
Footer.jsx

About Green Bridge
Contact Info & Social Links
Minimal, clean style
Sidebar.jsx

Role-specific: Dashboard, My Listings, Offers, Profile
Hidden on mobile, toggleable
ProductCard.jsx

Image, title, price/quantity, CTA button
OfferModal.jsx

Form popup: price offer, contact info
RatingForm.jsx

Rating stars + feedback + image/video file input
🧠 Functional Notes:

Use React Router for navigation
Tailwind only (no external CSS files)
Responsive layout for all screens
All layouts/pages in JSX
Include dummy state logic for testing layout
🌐 Roles & Routing:

👨‍🌾 Farmer → /farmer/dashboard
🏭 Factory → /factory/dashboard
🛡️ Admin → /admin/dashboard
📱 Mobile Responsiveness:

Use Tailwind responsive classes (sm, md, lg)
Hamburger sidebar
Scrollable cards and modals
=======
- React (with JSX)
- Vite
- Tailwind CSS

🎯 Objective:
Generate a frontend template for an agricultural waste management and product linking platform that connects Farmers and Factories through listings and offers.

✨ Pages to Include:
- Home
- Login
- Register
- Farmer Dashboard (/farmer/dashboard)
- Factory Dashboard (/factory/dashboard)
- Admin Dashboard (/admin/dashboard)
- Create Listing
- Browse Listings
- View Product
- Contacted Farmers
- Profile Page

📁 Folder Structure:
/src
├── components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Sidebar.jsx
│   ├── ProductCard.jsx
│   ├── OfferModal.jsx
│   └── RatingForm.jsx
├── layouts
│   ├── MainLayout.jsx     // For public pages
│   └── DashboardLayout.jsx // For logged-in users
├── pages
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── FarmerDashboard.jsx
│   ├── FactoryDashboard.jsx
│   ├── AdminDashboard.jsx
│   ├── CreateListing.jsx
│   ├── Listings.jsx
│   ├── ProductDetails.jsx
│   └── Profile.jsx
├── App.jsx
├── main.jsx
└── router.jsx

🎨 UI/UX Style:
- Primary Color: Green (#4CAF50)
- Secondary: Light Gray (#F3F4F6)
- Font: Inter or Roboto
- Rounded corners (rounded-2xl), soft shadows (shadow-md)
- Dashboard layout uses grid/flexbox
- Clean mobile-first design

🧩 Components to Include:
1. **Header.jsx**
   - Logo + Navigation (Home, Listings, About)
   - Right: Login/Register/Profile Dropdown
   - Mobile Hamburger Menu

2. **Footer.jsx**
   - About Green Bridge
   - Contact Info & Social Links
   - Minimal, clean style

3. **Sidebar.jsx**
   - Role-specific: Dashboard, My Listings, Offers, Profile
   - Hidden on mobile, toggleable

4. **ProductCard.jsx**
   - Image, title, price/quantity, CTA button

5. **OfferModal.jsx**
   - Form popup: price offer, contact info

6. **RatingForm.jsx**
   - Rating stars + feedback + image/video file input

🧠 Functional Notes:
- Use React Router for navigation
- Tailwind only (no external CSS files)
- Responsive layout for all screens
- All layouts/pages in JSX
- Include dummy state logic for testing layout

🌐 Roles & Routing:
- 👨‍🌾 Farmer → `/farmer/dashboard`
- 🏭 Factory → `/factory/dashboard`
- 🛡️ Admin → `/admin/dashboard`

📱 Mobile Responsiveness:
- Use Tailwind responsive classes (sm, md, lg)
- Hamburger sidebar
- Scrollable cards and modals
>>>>>>> main