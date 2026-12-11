
import mongoose from "mongoose";
import Student from "../models/Student.js";
import bcrypt from "bcryptjs";

export const connectTestDB = async () => {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
        throw new Error("MONGO_URI is missing");
    }

    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing");
    }

    await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 10000
    });

    console.log("Test database connected");
};

export const clearTestDB = async () => {
    await mongoose.connection.dropDatabase();
};

export const createTestAdmin = async () => {
    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    return await Student.create({
        name: "Test Admin",
        email: "admin@test.com",
        department: "CSE",
        age: 25,
        password: hashedPassword,
        role: "admin"
    });
};

export const closeTestDB = async () => {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }

    console.log("Test database disconnected");
};
