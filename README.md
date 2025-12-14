# Sweet Shop Management System

A full-stack web application for managing a premium sweet shop. Users can browse sweets, add them to a cart, place orders, and track their purchase history. It includes a comprehensive Admin Dashboard for inventory management.

## 🚀 Tech Stack
- **Frontend**: React.js, Vite, CSS (Premium Custom Styling)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT (JSON Web Tokens)
- **Image Handling**: Multer (Local Storage)

## 🛠️ Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### 1. Backend Setup
```bash
cd backend
npm install
npm run server
```
*The server will start on `http://localhost:4000`.*

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*The app will run on `http://localhost:5173` (or similar).*

### 3. Database Seeding (Optional)
To populate the database with sample sweets and download images automatically:
```bash
cd backend
node seedSweets.js
```

## ✨ Features
- **User Authentication**: Secure Login/Register flow.
- **Browse Sweets**: View products with images, prices, and descriptions.
- **Cart System**: Add/Remove items, view totals.
- **Checkout Flow**: Enter delivery details and complete purchase.
- **Order History**: View past orders and status.
- **Admin Panel**: Add new sweets, remove items, restock inventory.
- **Responsive Design**: Modern, vibrant UI fitting a sweet shop theme.

---

## 🤖 My AI Usage

### AI Tools Used
- **Google Deepmind's Agent (Antigravity)**: Served as the primary pair-programmer and technical lead for the project refactoring and polishing.

### How I Used Them
1.  **Refactoring & Architecture**:
    - I used the AI to restructure the backend API endpoints to adhere to strict TDD Kata requirements (e.g., standardizing route paths).
    - The AI helped implement the checkout architecture, ensuring valid data flow from the Frontend form to the Backend database.

2.  **Debugging & Reliability**:
    - When the application crashed due to undefined cart states (`SweetsList.jsx` crash), I asked the AI to identify the root cause. It fixed the issue by implementing robust null checks and safe initialization in the `StoreContext`.
    - I leveraged the AI to solve backend validation errors (e.g., missing `userId` in orders) by correctly wiring up the Authentication Middleware.

3.  **Asset Management**:
    - Instead of manually finding and saving images, I instructed the AI to "Restore Images". It wrote a custom seeding script that scraped/downloaded relevant images for all sweets and updated the database automatically.

4.  **UI/UX Design**:
    - I asked the AI to upgrade the look and feel. It replaced the default styling with a premium "Sweet Shop" theme using CSS variables and modern design principles.

### Reflection
Integrating AI into my workflow transformed the development process from strictly "coding" to "directing". Instead of getting stuck on syntax errors or missing assets, I could focus on high-level decisions—like how the checkout flow *should* feel—and let the AI handle the implementation. It significantly reduced the time spent on repetitive tasks (like database seeding) and accelerated debugging of complex state management issues. Use of the AI ensured code quality while allowing me to meet all functional requirements efficiently.
