import express from "express"
import Product from "../models/Product.js"
import { protect, admin } from '../middleware/authMiddleware.js'

//@route GET /api/admin/products
// @desc Get all products(admin only)
//@access Private/admin

const router = express.Router();

router.get("/", protect, admin, async (req, res) => {
    try {
        const products = await Product.find({})
        res.json(products)
    } catch (error) {
        console.error(error)
            res.status(500).json({message: "Server error"});
        
    }
})

export default router