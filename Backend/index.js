import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";

import connectDB from "./config/connection.js";
import activityRoutes from "./routes/activity.js";
import { errorHandler } from "./middlewares/error.js";
import { initializeSocket } from "./socket/socket.js";

dotenv.config();

const app = express();

const server = http.createServer(app);
const { PORT } = process.env;

initializeSocket(server);

connectDB();

app.use(cors());

app.use(express.json());

app.use("/api", activityRoutes);

app.use(errorHandler);

app.get("/", (req, res) => {
    res.send("Hello World!")
})

server.listen(PORT, () => {
    console.log(`Server is Running on port ${PORT}`);
});