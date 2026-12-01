import 'dotenv/config'
import express from 'express'
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import taskRoutes from "./routes/taskRoutes.js"

import './config/connection.js'


const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", taskRoutes);



app.get("/", (req, res) => {
  res.send("Welcome to our Backend Development Project!");
});

app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));