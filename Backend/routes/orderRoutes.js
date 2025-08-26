import express from "express"
import Order from "../models/Order.js"
import{ protect} from "../middleware/authMiddleware.js"

const router = express.Router();

//@route GET /api/order/my-orders
//@desc get logged in users orders
//@access private

router.get("/my-orders", protect, async (req, res) => {
    try {
        //find orders for the authenticated user
        const orders = await Order.find({ user: req.user._id }).sort({
            createdAt: -1
        }); //sort by most recent orders
        res.json(orders)
    } catch (error) {
        console.error(error);
        res.status(500).json({message: " Server error"})
        
    }
})

//@route GET /api/order/:id
//@desc Get order details by id
//@access private

router.get("/:id", protect, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate(
            "user",
            "name email"
        )
        if (!order) {
            return res.status(404).json({message: "Order not Found"})
        }
        //Return the full order details

        res.json(order)
    } catch (error) {
        console.error(error);
        res.status(500).json({message: "Server error"})
        
    }
})

export default router;