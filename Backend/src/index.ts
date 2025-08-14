import dotenv from "dotenv";
dotenv.config();
import express from 'express';
const app = express();
const port = process.env.SERVER_PORT;
import db from './db'
import { Server } from "socket.io";
import http from 'http'
import cors from 'cors';
import { socketEvent } from "./handleSocketConnection";
const server = http.createServer(app);
import path = require("path");
import fs from 'fs'
import bodyParser from "body-parser";

app.use(cors());
// app.use(express.json());
app.use('/images',express.static('./uploads'));
// app.use(express.urlencoded({extended:false}));
app.use(bodyParser.json({ limit: "10mb" }));
app.use(bodyParser.urlencoded({ extended: true, limit: "10mb" }));

const exportsDir = path.join(__dirname, 'exports');
if (!fs.existsSync(exportsDir)) {
    fs.mkdirSync(exportsDir, { recursive: true });
}

import allRouter from './router';
app.use('/',allRouter);

const io = new Server(server,{cors:{ origin: '*' } });

socketEvent(io);
export {io};

db.then(()=>{
    server.listen(port,()=> console.log('Server is Start on Port :',port));
});
