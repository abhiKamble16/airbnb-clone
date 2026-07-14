# MERN Airbnb Clone - Premium Portfolio Edition

A polished, production-ready Full-Stack MERN (MongoDB, Express, React/EJS, Node.js) web application inspired by Airbnb. This project has been optimized for visual excellence, performance, mobile responsiveness, and robust security, making it ideal for portfolio demonstration.

---

## 🚀 Key Features

- **Full CRUD Functionality**: Create, read, update, and delete property listings.
- **Review System**: Users can write reviews and leave star ratings for individual listings.
- **Secure Authentication**: User signup, login, and session persistence powered by Passport.js.
- **Role-Based Authorization**: Ownership controls prevent users from editing or deleting listings/reviews they do not own.
- **Robust Routing**: Built-in protection against invalid ObjectId queries (CastError prevention).
- **Responsive Layout**: Fluid layouts styled with premium typography, custom hover effects, and modern card designs.
- **Cloud Image Storage**: Integrated with Cloudinary for secure listing photo uploads.

---

## 🛠 Tech Stack

- **Frontend**: HTML5, EJS (Embedded JavaScript templates), Vanilla CSS, Bootstrap 5, FontAwesome Icons
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas (Mongoose ODM)
- **Authentication**: Passport.js & Passport-Local-Mongoose
- **File Uploads**: Multer & Cloudinary

---

## 📁 Folder Structure

```text
├── controller/         # Request handlers (listings, reviews, users)
├── init/               # Seeding script and sample dataset
├── modules/            # Mongoose schemas & models (User, Listing, Review)
├── public/             # Static files (CSS, client-side JS, images)
│   ├── css/            # Style sheets (style.css, navbar.css, rating.css)
│   └── js/             # Client-side validation and interactive scripts
├── routers/            # Express routers dividing routes by concern
├── utils/              # General helper functions (async wrappers, error handlers)
├── views/              # EJS template engine pages
│   ├── includes/       # Reusable navbar, footer components
│   ├── layouts/        # Global layout templates (boilerplate)
│   ├── listings/       # Property listings EJS templates
│   └── users/          # Authentication EJS templates
├── .env                # Environment configuration (ignored in git)
├── app.js              # Application entry point
├── middleware.js       # Authentication & safety validation middlewares
└── package.json        # NPM dependencies and scripts
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd airbnb-clone
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory:
```env
PORT=3000
NODE_ENV=development
ATLASDB_URL=your_mongodb_atlas_connection_string
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

### 4. Seed the Database
Populate the database with 15 unique, high-quality, realistic listings automatically:
```bash
npm run seed
```
*(Alternatively: `node init/index.js`)*

Seeding also automatically creates a default owner account:
- **Username**: `admin`
- **Password**: `admin123`

### 5. Start the Application
Run the local development server:
```bash
npm start
```
*(Alternatively: `node app.js`)*

The server will spin up on **http://localhost:3000** and start at the `/listings` page.

---

## 🛡 Security & Best Practices

- **CastError Prevention**: Employs Object ID validation middlewares to ensure routes like `/listings/:id` only process valid 24-character hexadecimal MongoDB IDs, preventing backend crashes from malformed dynamic route queries (e.g. `/listings/login`).
- **Input Validation**: Client-side HTML5 validation is reinforced with Joi validation on the server layer for listing data and reviews.
- **Secure File Uploads**: Media uploads are streamed directly to Cloudinary and never stored locally in production.
