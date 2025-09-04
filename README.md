# 🛍️ MERN Product Store

A modern, full-stack e-commerce product management application built with the MERN stack, featuring a beautiful UI and seamless user experience.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-61DAFB?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)

## ✨ Features

- 🎨 **Modern UI/UX** - Beautiful interface built with Chakra UI
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🔐 **RESTful API** - Clean and organized backend architecture
- ⚡ **Real-time Updates** - Instant feedback with Zustand state management
- 🌙 **Dark/Light Mode** - Toggle between themes
- 🎯 **Product Management** - Full CRUD operations for products
- 📊 **State Management** - Efficient state handling with Zustand
- 🚀 **Fast Development** - Hot reload with Vite

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool
- **Chakra UI** - Simple, modular, and accessible component library
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

## 🎨 Live Demo

🌐 **Check out the live application:** [Product Store Demo](https://product-store-rishi.onrender.com/)

### Quick Preview
- Browse products in a beautiful, responsive interface
- Create, update, and delete products in real-time
- Experience smooth dark/light mode switching
- Test full CRUD functionality

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account or local MongoDB installation
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/arkarishi/Product-Store-MERN-Project-.git
   cd Product-Store-MERN-Project-
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Environment Setup**
   
   Create a `.env` file in the root directory:
   ```env
   MONGO_URI=your_mongodb_connection_string
   PORT=3000
   NODE_ENV=development
   ```

5. **Start the application**
   
   **Development mode (with hot reload):**
   ```bash
   # Terminal 1 - Backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```
   
   **Production mode:**
   ```bash
   npm run build
   npm start
   ```

## 📁 Project Structure

```
PRODUCT-STORE-MERN-PROJECT/
├── 📁 backend/
│   ├── 📁 config/
│   │   └── db.js
│   ├── 📁 controllers/
│   │   └── product.controller.js
│   ├── 📁 models/
│   │   └── product.model.js
│   ├── 📁 routes/
│   │   └── product.route.js
│   └── server.js
├── 📁 frontend/
│   ├── 📁 public/
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── 📁 pages/
│   │   │   ├── CreatePage.jsx
│   │   │   └── HomePage.jsx
│   │   ├── 📁 store/
│   │   │   └── product.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── .env
├── package.json
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/products` | Get all products |
| `POST` | `/api/products` | Create a new product |
| `PUT` | `/api/products/:id` | Update a product |
| `DELETE` | `/api/products/:id` | Delete a product |

### Example API Usage

**Create Product:**
```json
POST /api/products
{
  "name": "Awesome Product",
  "price": 99.99,
  "image": "https://example.com/image.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Awesome Product",
    "price": 99.99,
    "image": "https://example.com/image.jpg"
  }
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- [Chakra UI](https://chakra-ui.com/) for the amazing component library
- [Zustand](https://github.com/pmndrs/zustand) for simple state management
- [Vite](https://vitejs.dev/) for the blazing fast build tool
- [MongoDB](https://www.mongodb.com/) for the powerful database

## 📧 Connect

**GitHub:** [@arkarishi](https://github.com/arkarishi)

**Project Link:** [https://github.com/arkarishi/Product-Store-MERN-Project-](https://github.com/arkarishi/Product-Store-MERN-Project-)

---

<div align="center">
  <strong>⭐ If you found this project helpful, please give it a star! ⭐</strong>
</div>