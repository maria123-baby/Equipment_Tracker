import express from 'express';
import cors from 'cors';
import dotenv from "dotenv";
import equipmentRoutes from './routes/equipmentroutes.js';
import authMiddleware from "./middlewares/authMiddleware.js";
import userRoutes from './routes/userRoutes.js';
import {Server} from "socket.io";
import http  from 'http';
dotenv.config();
import { checkconnection} from './db/config.js';
import  { createTable } from '../Database/Schema.js';
const app = express();
const httpServer = http.createServer(app);

app.use(cors({
    origin: 'http://localhost:5173'
}));
app.use(express.json());
app.use('/api',userRoutes);
app.use("/api/equipments",authMiddleware, equipmentRoutes);
const io = new Server(httpServer, {
    cors:{origin: "http://localhost:5173"},
    methods:["GET","POST", "PUT", "DELETE"]
});

app.set("io",io);
io.on('connection',(socket)=>{
    console.log('User connected');
    socket.on('disconnect',()=>{
        console.log('User disconnected');
    })
})
const PORT = process.env.PORT || 3000
httpServer.listen(PORT, async ()=>{
    console.log(`Server listening in port ${PORT}`);
    try{
        await checkconnection();
        await createTable();
    }
    catch(error){
        console.log(error);
    }
});