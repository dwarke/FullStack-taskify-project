"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.teamValidation = exports.projectValidation = void 0;
const joi_1 = __importDefault(require("joi"));
const objectIdValidator = joi_1.default.string().regex(/^[0-9a-fA-F]{24}$/).message('Invalid projectId format');
exports.projectValidation = joi_1.default.object({
    createdBy: objectIdValidator.required(),
    title: joi_1.default.string().required(),
    description: joi_1.default.string()
        .required(),
    dueDate: joi_1.default.date()
        .greater('now')
        .required()
        .messages({
        'date.greater': 'Due date must be in the future',
        'any.required': 'Due date is required'
    }),
    status: joi_1.default.string().required(),
    file: joi_1.default.array().items(joi_1.default.string().uri()).required(),
});
exports.teamValidation = joi_1.default.object({
    projectId: objectIdValidator.required(),
    userId: objectIdValidator.required(),
});
//# sourceMappingURL=project.validation.js.map