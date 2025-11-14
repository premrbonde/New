# Final Report: Next-Gen Online Book Store

## 1. Project Summary

This project is a full-stack web application that serves as a modern online book store. It is designed as a final-year B.Tech project with a focused scope, achievable within a 4-6 week timeframe. The application provides a seamless user experience with features like user authentication, book browsing and searching, a shopping cart, and a mock checkout process. A key feature is the real-time stock update system, which instantly reflects changes in book availability to all connected users. The project also includes an admin dashboard for managing the book inventory.

## 2. Features Implemented

### User Features
- **Signup / Login:** Secure user authentication using JSON Web Tokens (JWT).
- **Browse Books:** Users can view a list of all available books.
- **Search:** Users can search for books by title or author.
- **Book Detail Page:** A dedicated page for each book, showing detailed information and the current stock status. The stock badge is animated and updates in real-time.
- **Add to Cart:** A client-side shopping cart allows users to add and manage the books they want to purchase.
- **Checkout:** A mock checkout process that decrement's the stock of the purchased books transactionally.
- **Order History:** Users can view a list of their past orders.

### Admin Features
- **Admin Login:** Admins log in through the same system, but are identified by a special email format (`@admin.com`).
- **Book Management:** Admins can add, edit, and delete books through the admin dashboard.
- **Stock Updates:** Admins can manually update the stock of any book. These changes are reflected in real-time for all users.

### Real-Time Features
- **Real-time Stock Updates:** The application uses MongoDB Change Streams and Socket.IO to provide real-time updates of book stock. When the stock of a book is updated in the database (either through a purchase or an admin action), a `stock:update` event is emitted from the backend to all connected clients. The frontend then instantly updates the UI to reflect the new stock level, accompanied by a subtle animation to draw the user's attention.

## 3. System Architecture

The application is architected as a classic single-page application (SPA) with a separate frontend and backend.

### Frontend
- **Framework:** React (using Create React App)
- **Routing:** React Router is used for client-side routing.
- **State Management:** A combination of React's Context API and component-level state is used to manage the application's state. `AuthContext` manages user authentication, and `CartContext` manages the shopping cart.
- **Styling:** Tailwind CSS is used for styling, providing a clean and modern UI. Framer Motion is used for subtle animations.
- **Real-Time Communication:** The Socket.IO client library is used to connect to the backend and listen for real-time events.

### Backend
- **Framework:** Node.js and Express
- **Database:** MongoDB Atlas is used as the database, and Mongoose is used as the Object Data Modeling (ODM) library.
- **Authentication:** JWTs are used to secure the API endpoints. Middleware is used to protect routes and check for admin privileges.
- **Real-Time Communication:** The Socket.IO library is used to create a real-time communication channel with the clients.
- **Transactional Checkout:** MongoDB sessions and transactions are used to ensure that the stock is updated correctly and an order is created atomically during the checkout process.

### Real-Time Stock Update Mechanism
1. The backend opens a MongoDB Change Stream on the `books` collection.
2. The change stream listens for any update operations on the collection.
3. When an update occurs, the backend checks if the `stock` field was modified.
4. If the `stock` field was modified, the backend emits a `stock:update` event via Socket.IO, sending the book's ID and the new stock level.
5. All connected clients receive this event.
6. The frontend, upon receiving the event, updates the state of the relevant book, which triggers a re-render of the UI with the new stock information.

## 4. How to Run the Demo

To run the application locally, please follow the detailed instructions in the `README.md` file. The instructions cover setting up the environment, installing dependencies, seeding the database, and running both the frontend and backend servers.
