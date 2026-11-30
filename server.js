import 'dotenv/config'
import express from 'express'
import mongoose from "mongoose";

import './config/connection.js'


const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());


app.get("/", (req, res) => {
  res.send("Welcome to our Backend Development Project!");
});

app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));