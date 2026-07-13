import express from "express";

import { Server } from "socket.io";

import mongoose from "mongoose";

import cors from "cors";

const app = express();


app.use(cors());
app.use(express.json());


app.get("/home", (req, res) => {
    return res.json({ hello: "World" });
});

const start = async () => {
    app.listen(8000, () => {
        console.log("Listening on port 8000");
    });

}

start();
