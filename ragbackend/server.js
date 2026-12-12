
import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRoutes.js";
import cors from "cors";

const app = express();

const CLIENT_URL =
  process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({
  origin: CLIENT_URL
}));

app.use(express.json());

// Backend status route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "RAG Backend is running successfully!"
  });
});

// PDF chatbot APIs
app.use("/api/documents", documentRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
      console.log("Client URL:", CLIENT_URL);
      console.log(
        "Gemini API Key:",
        process.env.GEMINI_API_KEY ? "Loaded successfully" : "Missing"
      );
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
