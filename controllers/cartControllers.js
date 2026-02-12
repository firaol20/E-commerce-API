import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// Get current cart
export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: 'global' });

    if (!cart) {
      cart = new Cart({ userId: 'global', items: [] });
      await cart.save();
    }

    // Populate product details
    const populatedCart = await Cart.findById(cart._id)
      .populate('items.productId', 'name price imageUrl stock');

    res.json({
      success: true,
      data: populatedCart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        error: 'Product ID is required'
      });
    }

    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        error: 'Quantity must be at least 1'
      });
    }

    // Check if product exists and has enough stock
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        error: `Insufficient stock. Available: ${product.stock}`
      });
    }

    // Get or create cart
    let cart = await Cart.findOne({ userId: 'global' });

    if (!cart) {
      cart = new Cart({ userId: 'global', items: [] });
    }

    // Check if product already in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
      // Update quantity
      const newQuantity = cart.items[existingItemIndex].quantity + quantity;

      // Check stock with new quantity
      if (product.stock < newQuantity) {
        return res.status(400).json({
          success: false,
          error: `Insufficient stock for ${product.name}. Available: ${product.stock}`
        });
      }

      cart.items[existingItemIndex].quantity = newQuantity;
    } else {
      // Add new item
      cart.items.push({
        productId,
        quantity
      });
    }

    await cart.save();

    // Populate before returning
    const populatedCart = await Cart.findById(cart._id)
      .populate('items.productId', 'name price imageUrl stock');

    res.status(201).json({
      success: true,
      message: 'Item added to cart',
      data: populatedCart
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: 'Invalid product ID'
      });
    }
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Update cart items
export const updateCart = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items)) {
      return res.status(400).json({
        success: false,
        error: 'Items must be an array'
      });
    }

    // Validate all items
    for (const item of items) {
      if (!item.productId || !item.quantity) {
        return res.status(400).json({
          success: false,
          error: 'Each item must have productId and quantity'
        });
      }

      if (item.quantity < 1) {
        return res.status(400).json({
          success: false,
          error: 'Quantity must be at least 1'
        });
      }

      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({
          success: false,
          error: `Product ${item.productId} not found`
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          error: `Insufficient stock for ${product.name}. Available: ${product.stock}`
        });
      }
    }

    // Get or create cart
    let cart = await Cart.findOne({ userId: 'global' });

    if (!cart) {
      cart = new Cart({ userId: 'global', items: [] });
    }

    // Update cart items
    cart.items = items.map(item => ({
      productId: item.productId,
      quantity: item.quantity
    }));

    await cart.save();

    // Populate before returning
    const populatedCart = await Cart.findById(cart._id)
      .populate('items.productId', 'name price imageUrl stock');

    res.json({
      success: true,
      message: 'Cart updated successfully',
      data: populatedCart
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: 'Invalid product ID'
      });
    }
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    let cart = await Cart.findOne({ userId: 'global' });

    if (!cart) {
      return res.status(404).json({
        success: false,
        error: 'Cart not found'
      });
    }

    // Check if item exists in cart
    const itemExists = cart.items.some(
      item => item.productId.toString() === productId
    );

    if (!itemExists) {
      return res.status(404).json({
        success: false,
        error: 'Item not found in cart'
      });
    }

    // Remove the item
    cart.items = cart.items.filter(
      item => item.productId.toString() !== productId
    );

    await cart.save();

    // Populate before returning
    const populatedCart = await Cart.findById(cart._id)
      .populate('items.productId', 'name price imageUrl stock');

    res.json({
      success: true,
      message: 'Item removed from cart',
      data: populatedCart
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: 'Invalid product ID'
      });
    }
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};