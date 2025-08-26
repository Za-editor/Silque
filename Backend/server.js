import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js"; // import router directly
import productRoutes from "./routes/productRoutes.js";
import CartRoutes from "./routes/CartRoutes.js";
import checkoutRoutes from "./routes/checkoutRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import uploadRoute from "./routes/uploadRoutes.js"
import subscriberRoute from "./routes/subscriberRoute.js"
import adminRoutes from "./routes/adminRoutes.js"
import productAdminRoutes from "./routes/productAdminRoutes.js"
import adminOrderRoutes from "./routes/adminOrderRoutes.js"

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("WELCOME TO SILQUE API");
});

//API Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", CartRoutes);
app.use("/api/checkout", checkoutRoutes)
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoute)
app.use("/api", subscriberRoute);


//Admin Routes
app.use("/api/admin/users", adminRoutes);
app.use("/api/admin/products", productAdminRoutes)
app.use("/api/admin/orders", adminOrderRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
