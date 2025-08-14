"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectHistoryModel = exports.teamMemberModel = exports.projectModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const projectSchema = new mongoose_1.Schema({
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'user'
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    dueDate: {
        type: Date,
        required: true,
        validate: {
            validator: function (value) {
                return value.getTime() > Date.now();
            },
            message: "Due date must be in the future"
        }
    },
    file: [{
            type: String,
            required: true
        }],
    status: {
        type: String,
        enum: ['inProgress', 'canceled', 'complete'],
        default: 'inProgress'
    },
}, { timestamps: true, versionKey: false });
exports.projectModel = (0, mongoose_1.model)('project', projectSchema);
const TeamMembersSchema = new mongoose_1.Schema({
    projectId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "project",
        required: true,
    },
    userId: [{
            type: mongoose_1.default.Schema.Types.ObjectId,
            ref: "usersRegister",
            required: true,
        }],
}, { timestamps: true, versionKey: false });
exports.teamMemberModel = (0, mongoose_1.model)('teamMember', TeamMembersSchema);
const projectHistorySchema = new mongoose_1.Schema({
    projectId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'project'
    },
    projectName: {
        type: String,
    },
    updates: [
        {
            description: { type: String, required: true },
            updatedDate: { type: String },
            updatedTime: { type: String },
            updatedAt: { type: Date, default: Date.now }
        }
    ]
}, { timestamps: true, versionKey: false });
exports.projectHistoryModel = (0, mongoose_1.model)('projectsHistory', projectHistorySchema);
//# sourceMappingURL=project.module.js.map