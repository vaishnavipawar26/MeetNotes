import express from "express";
import dns from 'node:dns';
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { Server } from "socket.io";
import { Model} from "vosk-koffi"; 
import ConnectDb from "./config/db.js";
import { socketHandler } from "./socket.js";
import userRouter from "./routes/user.route.js";
import authRoute from "./routes/auth.route.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import historyRouter from "./routes/meeting.route.js";

// --- Configuration ---
dns.setServers(['8.8.8.8', '8.8.4.4']);
dotenv.config();


const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 8000;

// --- Middlewares ---
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5175"],
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// --- Routes ---
app.use("/api/auth", authRoute);
app.use("/api/user", userRouter);
app.use("/api/history",historyRouter);

// --- Server & Socket.io ---
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5175"],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// --- Gemini Initialization ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);


const geminiModel = genAI.getGenerativeModel(
  { model: "gemini-2.5-flash-lite" }, // Use the Lite version
  { apiVersion: "v1" }
);



// --- Vosk Initialization ---
const modelPath = path.join(__dirname, "vosk.models", "vosk-model-small-en-us-0.15");
const voskModel = new Model(modelPath); 

socketHandler(io, voskModel,geminiModel);

// --- Start Server ---
server.listen(port, () => {
  ConnectDb();
  console.log(`🚀 Server running on port ${port}`);
});
