import express from "express";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

//protected route
router.get("/me", protect, (req, res) => {
  res.json({
    message: "Welcome to the protected route",
    user: req.user,
    //jwt
  });
});
export default router;
