const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product');

const app = express();
app.use(express.json());
app.get('/', (req, res) => {
  res.send("API is working");
});
mongoose.connect('mongodb://127.0.0.1:27017/productDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.post('/product', async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

app.get('/avg-rating', async (req, res) => {
  const result = await Product.aggregate([
    { $unwind: "$reviews" },
    {
      $group: {
        _id: "$name",
        avgRating: { $avg: "$reviews.rating" }
      }
    }
  ]);
  res.json(result);
});

app.put('/update-stock/:id', async (req, res) => {
  const { sku, quantity } = req.body;

  const product = await Product.findById(req.params.id);
  await product.updateStock(sku, quantity);

  res.json(product);
});

app.listen(3000, () => console.log("Server running on port 3000"));