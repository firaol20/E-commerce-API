import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// Create order from cart
export const createOrder = async (req, res) => {
  try {
    const { customerInfo } = req.body;

    // Validate customer info
    if (!customerInfo || !customerInfo.name || !customerInfo.email || !customerInfo.address) {
      return res.status(400).json({
        success: false,
        error: 'Please provide customer name, email, and address'
      });
    }

    // Get cart with populated products
    const cart = await Cart.findOne({ userId: 'global' })
      .populate('items.productId');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Cart is empty'
      });
    }

    // Prepare order items and check stock
    const orderItems = [];
    let total = 0;

    for (const cartItem of cart.items) {
      const product = cartItem.productId;

      if (!product) {
        return res.status(404).json({
          success: false,
          error: `Product not found`
        });
      }

      // Check stock
      if (product.stock < cartItem.quantity) {
        return res.status(400).json({
          success: false,
          error: `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${cartItem.quantity}`
        });
      }

      // Calculate item total
      const itemTotal = product.price * cartItem.quantity;
      total += itemTotal;

      // Add to order items
      orderItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: cartItem.quantity
      });

      // Reduce stock
      product.stock -= cartItem.quantity;
      await product.save();
    }

    // Create order
    const order = new Order({
      items: orderItems,
      total,
      customerInfo: {
        name: customerInfo.name,
        email: customerInfo.email,
        address: customerInfo.address
      }
    });

    const savedOrder = await order.save();

    // Clear the cart
    cart.items = [];
    await cart.save();

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: savedOrder,
      receipt: {
        orderId: savedOrder._id,
        date: savedOrder.date,
        customer: savedOrder.customerInfo.name,
        total: `$${savedOrder.total.toFixed(2)}`,
        itemsCount: savedOrder.items.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get all orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ date: -1 });

    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get single order by ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: 'Invalid order ID format'
      });
    }
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};