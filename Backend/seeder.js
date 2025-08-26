import mongoose from "mongoose";
import dotenv from "dotenv";

import Product from "./models/Product.js";
import User from "./models/users.js";
import { Cart } from "./models/Cart.js";
import products from "./data/products.js";

dotenv.config();

//Connect to MongoDB
mongoose.connect(process.env.MONGO_URI);

//Function to seed the data

const seedData = async () => {
  try {
    //Clear existing Data
    await Product.deleteMany();
      await User.deleteMany();
      await Cart.deleteMany();

    //Create a default admin User
    const createdUser = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "123456789",
      role: "admin",
    });

    //Assign the default usser ID to each product
    const userID = createdUser._id;

    const sampleProducts = products.map((product) => {
      return { ...product, user: userID };
    });

    //insert the products in the database
    await Product.insertMany(sampleProducts);
    console.log("Product data Seeded Successfuly");
    process.exit();
  } catch (error) {
    console.error("Error seeding the data.", error);
  }
};

seedData();