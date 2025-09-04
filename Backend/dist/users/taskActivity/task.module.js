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
exports.commentModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const taskCommentSchema = new mongoose_1.Schema({
    projectId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'project'
    },
    projectName: {
        type: String,
    },
    taskId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'task'
    },
    taskName: {
        type: String,
    },
    userId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'usersRegister'
    },
    userName: {
        type: String,
    },
    comment: {
        type: String,
    },
    mentions: [{
            type: String,
            required: true
        }],
    like: [{
            userId: {
                type: mongoose_1.default.Schema.Types.ObjectId,
                ref: 'usersRegister',
                required: true
            },
            userName: {
                type: String,
            },
            emoji: {
                type: String,
                enum: ['smile', 'heart', 'strong'],
                required: true
            }
        }],
    reply: [{
            userId: {
                type: mongoose_1.default.Schema.Types.ObjectId,
                ref: 'usersRegister'
            },
            userName: {
                type: String,
            },
            comment: {
                type: String,
            },
        }]
}, { timestamps: true, versionKey: false });
exports.commentModel = (0, mongoose_1.model)('taskComment', taskCommentSchema);
//# sourceMappingURL=task.module.js.map