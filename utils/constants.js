// for constants like status codes, messages, etc.
import dotenv from "dotenv";

dotenv.config();

const constants = {
    STATUS_OK: 200,
    STATUS_NOT_FOUND: 404,
    STATUS_INTERNAL_SERVER_ERROR: 500,
    MESSAGE_PRODUCT_NOT_FOUND: "Product not found",
    MESSAGE_CART_NOT_FOUND: "Cart not found",
    MESSAGE_ORDER_NOT_FOUND: "Order not found",
    MESSAGE_INVALID_INPUT: "Invalid input",
    MESSAGE_SUCCESS: "Success",
    MESSAGE_ERROR: "Error",
};
 export default constants;