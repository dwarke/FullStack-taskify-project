"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.io = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const port = process.env.SERVER_PORT;
const db_1 = __importDefault(require("./db"));
const socket_io_1 = require("socket.io");
const http_1 = __importDefault(require("http"));
const cors_1 = __importDefault(require("cors"));
const handleSocketConnection_1 = require("./handleSocketConnection");
const server = http_1.default.createServer(app);
const path = require("path");
const fs_1 = __importDefault(require("fs"));
const body_parser_1 = __importDefault(require("body-parser"));
app.use((0, cors_1.default)());
app.use('/images', express_1.default.static('./uploads'));
app.use(body_parser_1.default.json({ limit: "10mb" }));
app.use(body_parser_1.default.urlencoded({ extended: true, limit: "10mb" }));
const exportsDir = path.join(__dirname, 'exports');
if (!fs_1.default.existsSync(exportsDir)) {
    fs_1.default.mkdirSync(exportsDir, { recursive: true });
}
const router_1 = __importDefault(require("./router"));
app.use('/', router_1.default);
const io = new socket_io_1.Server(server, { cors: { origin: '*' } });
exports.io = io;
(0, handleSocketConnection_1.socketEvent)(io);
db_1.default.then(() => {
    server.listen(port, () => console.log('Server is Start on Port :', port));
});
//# sourceMappingURL=index.js.map