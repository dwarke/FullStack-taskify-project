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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tasksRooms = exports.projectRooms = void 0;
const project_module_1 = require("./projectManager/project/project.module");
const task_module_1 = require("./projectManager/task/task.module");
const mongoose_1 = __importDefault(require("mongoose"));
const projectRooms = (socket, userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const projectRooms = yield project_module_1.projectModel.find({ createdBy: userId });
        const managerRoomIds = projectRooms.map((room) => room._id.toString());
        const teamMembers = yield project_module_1.teamMemberModel.find({ projectId: projectRooms });
        const teamRoomIds = teamMembers
            .flatMap(tm => tm.userId)
            .map(id => id.toString());
        const uniqueRoomIds = [...new Set([...managerRoomIds, ...teamRoomIds])];
        uniqueRoomIds.forEach((roomId) => socket.join(roomId));
    }
    catch (err) {
        console.error("Error joining room:", err);
    }
    ;
});
exports.projectRooms = projectRooms;
const tasksRooms = (socket, userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const objectUserId = new mongoose_1.default.Types.ObjectId(userId);
        const project = yield project_module_1.projectModel.findOne({ createdBy: objectUserId });
        const managerId = project === null || project === void 0 ? void 0 : project.createdBy.toString();
        const rooms = yield task_module_1.taskModel.find({ projectId: project === null || project === void 0 ? void 0 : project._id });
        const roomIds = rooms.flatMap(tm => tm.assignee)
            .map(id => id.toString());
        const uniqueRoomIds = [...new Set([...roomIds, managerId])];
        uniqueRoomIds.forEach((roomId) => socket.join(roomId));
        console.log("uniqueRoomIds-------", uniqueRoomIds);
    }
    catch (err) {
        console.error("Error joining room:", err);
    }
    ;
});
exports.tasksRooms = tasksRooms;
//# sourceMappingURL=socketRooms.js.map