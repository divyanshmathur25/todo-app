import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import todoRoutes from "./routes/todoRoutes.js";
import path from "path";

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/todos", todoRoutes);

// Serve frontend
app.use(express.static("public"));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});