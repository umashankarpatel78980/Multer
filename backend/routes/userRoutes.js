import express from "express";
import multer from "multer";
import { uploadPhoto, renderForm } from "../controllers/userController.js";

const router = express.Router();

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // store inside uploads folder
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  }
});

// Multer middleware
const upload = multer({ storage: storage });

// Routes
router.get("/upload", renderForm); // form page
router.post("/upload", upload.single("profile"), uploadPhoto); // file upload

export default router;
