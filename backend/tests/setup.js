
import mongoose from "mongoose";
import Student from "../models/Student.js";
import bcrypt from "bcryptjs";

export const connectTestDB = async () => {
    const mongoURI = process.env.TEST_MONGO_URI;

    if (!mongoURI) {
        throw new Error("TEST_MONGO_URI is missing. Configure a separate test database.");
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

    const admin = await Student.create({
        name: "Test Admin",
        email: "admin@test.com",
        department: "CSE",
        age: 25,
        password: hashedPassword,
        role: "admin"
    });

    return admin;
};

export const closeTestDB = async () => {
    await mongoose.disconnect();
    console.log("Test database disconnected");
};
