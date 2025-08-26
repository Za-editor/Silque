import mongoose from "mongoose";


const cartItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },
    name: String,
    image: String,
    price: String,
    size: String,
    color: String,
    quantity: {
        type: Number,
        default: 1,
    },
},
    {
        _id: false
    }
);

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    },
    guestId: {
        type: String,
        
    },
    products: [cartItemSchema],
    totalPrice: {
        type: Number,
        required: true,
        default: 0,
    }
},
{timestamps: true}
);

const CartItem = mongoose.model("CartItem", cartItemSchema); // optional, if you want direct access
const Cart = mongoose.model("Cart", cartSchema);

export { CartItem, Cart };