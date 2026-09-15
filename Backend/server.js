import express from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import branchRouter from "./routes/branchRoutes.js";
import subjectRouter from "./routes/subjectRoutes.js";
import resourceRouter from "./routes/resourceRoutes.js";
import noticeRouter from "./routes/noticeRoutes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT||5000;

// connection with db
connectDB();

//Middleware
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

//Routes
app.use("/api/auth", authRoutes);
app.use("/api/branches", branchRouter);
app.use("/api/subjects", subjectRouter);
app.use("/api/resources", resourceRouter);
app.use("/api/notices", noticeRouter);

app.get("/",(req,res) => {
    res.json({
        message:"AKSUinmate API is running",
    });
});

app.listen(PORT,() =>{
    console.log(`Server running on http://localhost:${PORT}`);
});