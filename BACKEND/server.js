import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import readingRoutes from "./routes/readingRoutes.js";
import deviceRoutes from "./routes/deviceRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Solar Power Plant Backend is running");
});

app.use("/api/readings", readingRoutes);
app.use("/api/devices", deviceRoutes);

const PORT = process.env.PORT || 5001;
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();