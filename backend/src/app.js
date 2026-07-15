import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import mongoose from "mongoose";
import cors from "cors";
import{connectToSocket} from "./controllers/socketManager.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(cors());
app.use(express.json());


const server = createServer(app);
const io =connectToSocket(server);



app.set("port", process.env.PORT || 8000);
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb",extended:true}));


app.use("/api/v1/users",userRoutes);

app.get("/home", (req, res) => {
    return res.json({ hello: "World" });
});

const start = async () => {
  
        const connectionDb = await mongoose.connect(
            "mongodb://AeroMeet:suRAJ@ac-qivfxvb-shard-00-00.ocbt8sc.mongodb.net:27017,ac-qivfxvb-shard-00-01.ocbt8sc.mongodb.net:27017,ac-qivfxvb-shard-00-02.ocbt8sc.mongodb.net:27017/?ssl=true&replicaSet=atlas-v7z1rz-shard-0&authSource=admin&appName=Cluster0-AeroMeet"
        );

        console.log(`MONGO Connected DB Host: ${connectionDb.connection.host}`);

        server.listen(app.get("port"), () => {
            console.log(`Listening on port ${app.get("port")}`);
        });
};

start();