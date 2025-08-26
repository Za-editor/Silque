import express from "express";
import User from "../models/users.js";
import jwt from "jsonwebtoken";
import {protect} from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   POST /api/users/register
// @desc    Register a new user
// @access  Public
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // Registration Logic (we’ll add later)
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "user already exists" });
    user = new User({ name, email, password });
    await user.save();

    //Create JWT Payload
    const payload = { user: { id: user._id, role: user.role } };

    //Sign and return the token alond with user data
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "40h" },
      (err, token) => {
        if (err) throw err;

        // Send the User and token In response
        res.status(201).json({
          user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
          token,
        });
      }
    );
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

//@route POST /api/user/login
//@desc Authenticate user
//@Access Public

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    //find user by email
    let user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid Credentials" });
    const isMatch = await user.matchPassword(String(password));


    if (!isMatch)
      return res.status(400).json({ message: "Invalid Credentials" });

    //Create JWT Payload
    const payload = { user: { id: user._id, role: user.role } };

    //Sign and return the token alond with user data
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "40h" },
      (err, token) => {
        if (err) throw err;

        // Send the User and token In response
        res.json({
          user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
          token,
        });
      }
    );
  } catch (error) {
    console.error("❌ Login Error:", error); // log full error
    res.status(500).send("Server Error");
  }
});

//@route GET /api/user/Profile
//@desc Get logged in User's Profile(Protected Route)
//@Access Private

router.get("/profile", protect, async (req, res) => {
  res.json(req.user)
})

export default router;
