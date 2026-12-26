# MyFirstAPI - Product CRUD API

A simple RESTful CRUD API for managing products built with **Express.js** using in-memory storage.

## Setup & Installation

1. Open your terminal inside the `MyFirstAPI` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   The server will run at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Check if the API is running |
| `POST` | `/products` | Create a new product |
| `GET` | `/products` | Get all products |
| `GET` | `/products/:id` | Get a single product by ID |
| `PUT` | `/products/:id` | Update a product by ID |
| `DELETE` | `/products/:id` | Delete a product by ID |

### Example Request Body (Create / Update)

```json
{
  "name": "Headphones",
  "price": 149.99,
  "description": "Noise-cancelling wireless headphones"
}
```
