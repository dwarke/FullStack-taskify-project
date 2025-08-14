import Joi, { optional } from "joi";

const objectIdValidator = Joi.string().regex(/^[0-9a-fA-F]{24}$/).message('Invalid projectId format');

export const commentValidation = Joi.object({
    projectId: objectIdValidator.required(),
    taskId:objectIdValidator.required(),
    userId: objectIdValidator.required(),
    comment:Joi.string().optional(),
    mentions: objectIdValidator.required(),
    like:Joi.boolean().optional(),
    emoji:Joi.string().valid('smile', 'heart', 'strong').optional(),
    reply: Joi.object({
        userId: objectIdValidator.optional(),
        comment: Joi.string().optional()
      }).optional()
});