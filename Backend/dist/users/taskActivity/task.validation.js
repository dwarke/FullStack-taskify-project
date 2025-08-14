"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentValidation = void 0;
const joi_1 = __importDefault(require("joi"));
const objectIdValidator = joi_1.default.string().regex(/^[0-9a-fA-F]{24}$/).message('Invalid projectId format');
exports.commentValidation = joi_1.default.object({
    projectId: objectIdValidator.required(),
    taskId: objectIdValidator.required(),
    userId: objectIdValidator.required(),
    comment: joi_1.default.string().optional(),
    mentions: objectIdValidator.required(),
    like: joi_1.default.boolean().optional(),
    emoji: joi_1.default.string().valid('smile', 'heart', 'strong').optional(),
    reply: joi_1.default.object({
        userId: objectIdValidator.optional(),
        comment: joi_1.default.string().optional()
    }).optional()
});
//# sourceMappingURL=task.validation.js.map