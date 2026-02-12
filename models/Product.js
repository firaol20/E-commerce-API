import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
    min: [0, "Price must be positive"],
  },
  stock: {
    type: Number,
    required: true,
    min: [0, "Stock must be non-negative"],
  },
  category: {
    type: String,
    enum: [
      "Electronics",
      "Clothing",
      "Books",
      "Home",
      "Beauty",
      "Sports",
      "Toys",
      "Other",
    ],
    default: "Other",
  },
  imageUrl: {
    type: String,
    default: "",
  },
});

const Product = mongoose.model("Product", ProductSchema);
export default Product;
