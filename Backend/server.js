import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT||5000;

// connection with db
connectDB();

//Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use("/api/auth", authRoutes);

app.get("/",(req,res) => {
    res.json({
        message:"AKSUinmate API is running",
    });
});

app.listen(PORT,() =>{
    console.log(`Server running on http://localhost:${PORT}`);
});