const mongoose = require('mongoose');

const variantSchema = new mongoose.Schema({
  sku: { type: String, required: true },
  color: String,
  price: Number,
  stock: Number
});

const reviewSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  rating: Number,
  comment: String
});

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  variants: [variantSchema],
  reviews: [reviewSchema],
  avgRating: Number
});


productSchema.index({ category: 1 });
productSchema.index({ "variants.sku": 1 });

productSchema.methods.updateStock = function (sku, quantity) {
  const variant = this.variants.find(v => v.sku === sku);
  if (!variant) throw new Error("Variant not found");
  variant.stock += quantity;
  return this.save();
};

module.exports = mongoose.model('Product', productSchema);