import { Socket } from "socket.io";
import { projectModel, teamMemberModel } from "./projectManager/project/project.module";
import { taskModel } from "./projectManager/task/task.module";
import mongoose from "mongoose";

export const projectRooms = async (socket: Socket, userId: string) => {
    try {


        const projectRooms = await projectModel.find({ createdBy: userId });
        const managerRoomIds = projectRooms.map((room) => room._id.toString());
        // console.log("projectRooms----------", projectRooms);

        const teamMembers = await teamMemberModel.find({ projectId: projectRooms });
        const teamRoomIds = teamMembers
            .flatMap(tm => tm.userId) // flatten arrays
            .map(id => id.toString());
        // console.log("teamMembers----------", teamMembers);

        const uniqueRoomIds = [...new Set([...managerRoomIds, ...teamRoomIds])];
        // console.log("uniqueRoomIds----------", uniqueRoomIds);

        uniqueRoomIds.forEach((roomId) => socket.join(roomId));

    } catch (err) {
        console.error("Error joining room:", err);
    };
};

export const tasksRooms = async (socket: Socket, userId: string) => {
    try {
        const objectUserId = new mongoose.Types.ObjectId(userId);
        const project = await projectModel.findOne({ createdBy: objectUserId });
        const managerId = project?.createdBy.toString();
        // console.log("managerId-------", objectUserId);
        const rooms = await taskModel.find(
            { projectId: project?._id }
        );
        const roomIds = rooms.flatMap(tm => tm.assignee) // flatten arrays
            .map(id => id.toString());
        // console.log("roomIds-------", roomIds);
        const uniqueRoomIds = [...new Set([...roomIds, managerId!])];
        uniqueRoomIds.forEach((roomId) => socket.join(roomId));
        console.log("uniqueRoomIds-------", uniqueRoomIds);


    } catch (err) {
        console.error("Error joining room:", err);
    };
};
