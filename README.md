# Next-Gen Online Book Store

This is a full-stack web application for a modern online book store. It includes features like user authentication, book browsing, real-time stock updates, and an admin panel for managing books.

## Features

- User signup and login with JWT authentication.
- Browse and search for books.
- View book details with real-time stock information.
- Add books to a shopping cart.
- Mock checkout process with transactional stock updates.
- View order history.
- Admin panel to add, edit, and delete books.
- Real-time stock updates using MongoDB Change Streams and Socket.IO.
- Clean, animated UI built with React and Tailwind CSS.

## Tech Stack

- **Frontend:** React, React Router, Socket.IO Client, Tailwind CSS
- **Backend:** Node.js, Express, Mongoose, Socket.IO
- **Database:** MongoDB Atlas
- **Authentication:** JSON Web Tokens (JWT)

## Getting Started

### Prerequisites

- Node.js and npm installed
- A free MongoDB Atlas account

### Installation and Setup

1. **Clone the repository:**
   ```sh
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Set up the backend:**
   - Navigate to the `server` directory: `cd server`
   - Install dependencies: `npm install`
   - Create a `.env` file by copying the `.env.example` file.
   - In your MongoDB Atlas account, create a new cluster and get your connection string. Replace `your_mongodb_atlas_connection_string` in the `.env` file with your actual connection string.
   - Set a `JWT_SECRET` in the `.env` file. This can be any random string.

3. **Set up the frontend:**
   - Navigate to the `client` directory: `cd client`
   - Install dependencies: `npm install`

4. **Seed the database:**
   - Make sure you are in the `server` directory.
   - Run the seed script: `npm run seed`
   - This will populate the database with some sample book data.

### Running the application

1. **Start the backend:**
   - Make sure you are in the `server` directory.
   - Run the command: `npm start`
   - The backend server will be running on `http://localhost:5000`.

2. **Start the frontend:**
   - Make sure you are in the `client` directory.
   - Run the command: `npm start`
   - The frontend development server will open in your browser at `http://localhost:3000`.

## Admin Credentials

To create an admin user, sign up with an email address that ends in `@admin.com`. For example, `admin@admin.com`. This will automatically assign the 'admin' role to the user.
