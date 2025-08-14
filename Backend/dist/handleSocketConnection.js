"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.socketEvent = socketEvent;
const auth_middleware_1 = require("./authentication/auth.middleware");
const socketRooms_1 = require("./socketRooms");
function socketEvent(io) {
    io.use(auth_middleware_1.verifySocketToken);
    io.on('connection', (socket) => __awaiter(this, void 0, void 0, function* () {
        console.log('New client connected:', socket.id);
        const userId = socket.user._id;
        try {
            yield Promise.all([
                (0, socketRooms_1.projectRooms)(socket, userId),
                (0, socketRooms_1.tasksRooms)(socket, userId),
            ]);
            console.log(`User ${userId} joined all relevant rooms.`);
        }
        catch (err) {
            console.error('Error during room joining:', err);
        }
        socket.on('disconnect', () => {
            console.log('Client disconnected:', socket.id);
        });
    }));
}
;
//# sourceMappingURL=handleSocketConnection.js.map