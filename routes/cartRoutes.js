import express from 'express';
import {
  getCart,
  addToCart,
  updateCart,
  removeFromCart,
} from '../controllers/cartControllers.js';

const router = express.Router();

router.get('/', getCart);
router.post('/', addToCart);
router.put('/', updateCart);
router.delete('/:productId', removeFromCart);


export default router;