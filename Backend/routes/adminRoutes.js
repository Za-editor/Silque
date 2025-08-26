import express from "express";
import User from "../models/users.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

//@route GET /api/admin/users
//@desc get all users(Admin only request)
//@access Private/admin

router.get("/", protect, admin, async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
});

//@route POST /api/admin/users
//@desc add a new User (admin only)
//@access Private/admin

router.post("/", protect, admin, async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User Already Exist" });
    }
    user = new User({
      name,
      email,
      password,
      role: role || "customer",
    });
    const createdUser = await user.save();

    // Return the full user object
    return res.status(201).json(createdUser);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
});

//@route PUT /api/admin/users/:id
//@desc Update user info(admin only) name email and role
//@access Private/admin

router.put("/:id", protect, admin, async (req, res)=> {
    try {
        const user = await User.findById(req.params.id)
        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            user.role = req.body.role || user.role;
        }

        const updatedUser = await user.save()
        res.json({message: "User updated Successfully", user: updatedUser })
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Server Error"})
        
    }
})

//@route PUT /api/admin/users/:id
//@desc Delete a user
//@access Private/admin


router.delete("/:id", protect, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id); 
        if (user) {
            await user.deleteOne();
           return res.json({message: "User Deleted successfully"})
        } else {
          return  res.status(404).json({message: "User Not found"})
        }
    } catch (error) {
               console.error(error);
        return res.status(500).json({message: "Server Error"})
    }
} )

export default router;
