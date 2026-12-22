import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import readingRoutes from "./routes/readingRoutes.js";
import deviceRoutes from "./routes/deviceRoutes.js";
import http from "http";
import { Server } from "socket.io";
import { startTelemetrySimulation } from "./scripts/simulator.js";

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Solar Power Plant Backend is running");
});

app.use("/api/readings", readingRoutes);
app.use("/api/devices", deviceRoutes);

io.on("connection", (socket) => {
    console.log(`Dashboard Client Connected: ${socket.id}`);

    socket.on("disconnect", () => {
        console.log(`Client Disconnected: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 5001;
const startServer = async () => {
    await connectDB();

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        startTelemetrySimulation(io);
    });
};

startServer();
