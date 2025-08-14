import { verifySocketToken } from "./authentication/auth.middleware";
import { Socket, Server as SocketIOServer } from "socket.io";
import { projectRooms, tasksRooms} from "./socketRooms";

export function socketEvent(io: SocketIOServer) {

    io.use(verifySocketToken);
    io.on('connection', async (socket: Socket) => {
        console.log('New client connected:', socket.id);
        const userId = socket.user._id;
        try {
            await Promise.all([
                projectRooms(socket, userId),
                tasksRooms(socket, userId),
            ]);

            console.log(`User ${userId} joined all relevant rooms.`);
        } catch (err) {
            console.error('Error during room joining:', err);
        }
        socket.on('disconnect', () => {
            console.log('Client disconnected:', socket.id);
        });
    });
};