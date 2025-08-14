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
exports.taskHistoryModel = exports.taskModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const taskSchema = new mongoose_1.Schema({
    projectId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'project'
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    assignee: [{
            type: String,
            required: true
        }],
    dueDate: {
        type: String,
        required: true,
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium',
    },
    file: [{
            type: String,
            required: true
        }],
    status: {
        type: String,
        enum: ['toDo', 'inProgress', 'done'],
        default: 'toDo',
    },
}, { timestamps: true, versionKey: false });
exports.taskModel = (0, mongoose_1.model)('task', taskSchema);
const taskHistorySchema = new mongoose_1.Schema({
    projectId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'project'
    },
    taskId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'task'
    },
    taskName: {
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
exports.taskHistoryModel = (0, mongoose_1.model)('taskHistory', taskHistorySchema);
//# sourceMappingURL=task.module.js.map