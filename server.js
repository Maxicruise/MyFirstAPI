const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', price: 999.99, description: 'High-performance laptop' },
  { id: 2, name: 'Smartphone', price: 499.99, description: 'Latest smartphone model' }
];
let nextId = 3;

app.get('/', (req, res) => {
  res.send('Product CRUD API is running');
});

app.post('/products', (req, res) => {
  const { name, price, description } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: 'Product name and price are required.' });
  }

  const newProduct = {
    id: nextId++,
    name,
    price: Number(price),
    description: description || ''
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  res.json(product);
});

app.put('/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  const { name, price, description } = req.body;

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = Number(price);
  if (description !== undefined) product.description = description;

  res.json(product);
});

app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  const [deletedProduct] = products.splice(index, 1);
  res.json({ message: 'Product deleted successfully.', product: deletedProduct });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
