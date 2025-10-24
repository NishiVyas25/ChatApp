import express from 'express';
import {Server} from 'socket.io';
import dotenv from 'dotenv';
import http from 'http';
import mongoose from 'mongoose';
import cors from 'cors';

//routes
import authRoutes from './routes/auth.js';
import conversationRoutes from './routes/conversations.js';
import messageRoutes from './routes/messages.js';

const app = express();
dotenv.config()

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"],
    },
});

const PORT = process.env.PORT || 5000;

//middleware
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(()=>console.log('DB connection established'))
.catch((err)=>console.log(err));

app.use('/api/auth', authRoutes)
app.use('/api/conversations', conversationRoutes);
app.use('/auth/message', messageRoutes);

io.on('connection', (socket)=> {
    console.log('A user connected');
});

// const socket = io();
// socket.io('connect', ()=>{
//     console.log("Connected to the server");
// });

server.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});