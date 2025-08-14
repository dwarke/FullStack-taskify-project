"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskHistoryValidationSchema = exports.taskValidationSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.taskValidationSchema = joi_1.default.object({
    projectId: joi_1.default.string().hex().length(24).required(),
    title: joi_1.default.string().trim().required().messages({
        "string.empty": "Title is required",
    }),
    description: joi_1.default.string().trim().required().messages({
        "string.empty": "Description is required",
    }),
    assignee: joi_1.default.array().items(joi_1.default.string().required()).min(1).required().messages({
        "array.base": "Assignee must be an array",
        "array.min": "At least one assignee is required",
    }),
    dueDate: joi_1.default.date().iso().greater("now").required().messages({
        "date.greater": "Due date must be in the future",
        "date.base": "Due date must be a valid date",
    }),
    priority: joi_1.default.string()
        .valid("low", "medium", "high")
        .required()
        .messages({
        "any.only": "Priority must be one of: low, medium, high",
    }),
    file: joi_1.default.array().items(joi_1.default.string()).optional(),
    status: joi_1.default.string()
        .valid("toDo", "inProgress", "done")
        .optional(),
});
exports.taskHistoryValidationSchema = joi_1.default.object({
    projectId: joi_1.default.string().hex().length(24).required(),
    taskId: joi_1.default.string().hex().length(24).required(),
    updates: joi_1.default.array()
        .items(joi_1.default.object({
        description: joi_1.default.string().required(),
        updatedAt: joi_1.default.date().optional(),
    }))
        .min(1)
        .required(),
});
//# sourceMappingURL=task.validation.js.map