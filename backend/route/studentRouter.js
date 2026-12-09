
import express from "express";

import {
    getStudents,
    addStudent,
    getStudentById,
    updateStudentById,
    deleteStudentById,
    registerStudent,
    loginStudent,
    getProfile
} from "../controllers/studentController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Register
router.post("/register", registerStudent);

// Login
router.post("/login", loginStudent);

// Get profile
router.get("/profile", authMiddleware, getProfile);

// Get all students - Admin and Student
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin", "student"),
    getStudents
);

// Add student - Admin only
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("file"),
    validateSchema,
    addStudent
);

// Get student by ID
router.get(
    "/:id",
    authMiddleware,
    getStudentById
);

// Update student - Admin only
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    updateStudentById
);

// Delete student - Admin only
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteStudentById
);

// Upload file
router.post("/upload", authMiddleware, upload.single("file"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No file uploaded"
        });
    }

    res.status(200).json({
        success: true,
        message: "File uploaded successfully"
    });
});

export default router;
