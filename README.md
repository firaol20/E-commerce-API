#  E-commerce API

A RESTful backend API for e-commerce applications built with **Node.js**, **Express**, and **MongoDB Atlas**.  
This project was developed as a mini-project to demonstrate CRUD operations, cart management, order processing, and API documentation.

 **Live API Documentation:** [Postman Documentation](https://documenter.getpostman.com/view/50522412/2sBXcBm21t)

---

##  Features

### Products
- ✅ Create, read, update, and delete products
- ✅ Filter products by category, minPrice, maxPrice
- ✅ Automatic validation (name required, price > 0, stock ≥ 0)

### Cart
- ✅ View cart, add items, update quantities, remove items
- ✅ Stock availability check before adding to cart
- ✅ Persistent cart (global user for simplicity)

### Orders
- ✅ Create orders from cart items
- ✅ Automatic stock reduction
- ✅ Customer information collection (name, email, address)
- ✅ Order receipt generation

### Additional
- ✅ Error handling with meaningful HTTP status codes
- ✅ MongoDB Atlas integration
- ✅ Postman collection with examples
- ✅ Clean MVC folder structure

---

## Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – Web framework
- **MongoDB Atlas** – Cloud database
- **Mongoose** – ODM for MongoDB
- **Postman** – API testing & documentation
- **Git & GitHub** – Version control

---

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)
- Postman (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/firaol20/E-commerce-API.git
   cd E-commerce-API
