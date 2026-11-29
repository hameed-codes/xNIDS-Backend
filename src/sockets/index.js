import { Server } from "socket.io";
import cookieParser from "cookie-parser";
import jwt from 'jsonwebtoken';
import env from "../config/env.js";

let io;

export const initSocket = (server) => {
    io = new Server(server, {
        cors: {origin: env.clientOrigin, credentials: true}
    });

    io.engine.use(cookieParser());

    io.use((socket, next)=> {
        const token = socket.request.cookies?.token

        if(!token) {
            return next(new Error('Not logged in'));
        }

        try {
            socket.user = jwt.verify(token, env.jwtSecret);
            next();

        } catch (err) {
            next(new Error('Invalid or expired token'));
        }
    });

    io.on('connection', (socket) => {
        console.log(`Socket connected: user ${socket.user.id}`);

        socket.on('disconnect', ()=> {
            console.log(`Socket disconnected: user ${socket.user.id}`);
        });
    });

    return io;

}




export const getIO = () => io;