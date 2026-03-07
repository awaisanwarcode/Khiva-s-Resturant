# Restaurant Management System (Khiva's Restaurant)

A full-stack restaurant management application featuring a customer-facing frontend, a dedicated admin dashboard, and a robust backend API.

## 📂 Project Structure

The repository is organized into three main components:

- **[backend](./backend)**: Node.js & Express server handling API requests, database interactions, and authentication.
- **[frontend](./frontend)**: React-based customer application for browsing the menu, managing a cart, and placing orders.
- **[Admin](./Admin)**: Vite & React-based administrative dashboard for managing food items and tracking customer orders.

---

## 🚀 Technologies Used

### Backend
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) (Native driver & Mongoose)
- **Security**: [Argon2](https://github.com/ranisalt/node-argon2) for password hashing and [JWT](https://jwt.io/) for authentication.
- **File Handling**: [Multer](https://github.com/expressjs/multer) for image uploads.

### Frontend & Admin
- **Library**: [React](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/) (for Admin) and [Create React App](https://create-react-app.dev/) (for Frontend).
- **Styling & Icons**: [FontAwesome](https://fontawesome.com/) icons.
- **Notifications**: [React-Toastify](https://fkhadra.github.io/react-toastify/introduction).

---

## ✨ Key Features

### 👤 Customer Application
- **Browse Menu**: Interactive menu exploration by category.
- **Shopping Cart**: Add/remove items and calculate totals in real-time.
- **Order Management**: Secure checkout and order history tracking.
- **User Authentication**: Sign up and log in functionality.

### 🛠️ Admin Dashboard
- **Menu Management**: Add new food items with images or delete existing ones.
- **Order Tracking**: View all customer orders and update their fulfillment status (e.g., "Food Processing").
- **Admin Profile**: Manage administrative settings and profile pictures.

---

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.
- [MongoDB](https://www.mongodb.com/try/download/community) instance running locally or in the cloud.

### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd Resturant
   ```

2. **Setup Backend**:
   - Navigate to the directory: `cd backend`
   - Install dependencies: `npm install`
   - Create a `.env` file in the `backend` folder and configure the following variables:
     ```env
     DB_ADD=your_mongodb_connection_string
     DB_NAME=your_db_name
     COLL_1=food_items_collection
     COLL_3=users_collection
     COLL_4=orders_collection
     COLL_5=admin_collection
     JWTKEY=your_secret_jwt_key
     ```
   - Start the server: `npm run dev`

3. **Setup Frontend**:
   - Navigate to the directory: `cd ../frontend`
   - Install dependencies: `npm install`
   - Start the app: `npm start`

4. **Setup Admin Panel**:
   - Navigate to the directory: `cd ../Admin`
   - Install dependencies: `npm install`
   - Start the dashboard: `npm run dev`

---

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any features or bug fixes.

## 📄 License

This project is licensed under the **ISC License**.
