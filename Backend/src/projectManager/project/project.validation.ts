import Joi from 'joi';

const objectIdValidator = Joi.string().regex(/^[0-9a-fA-F]{24}$/).message('Invalid projectId format');

export const projectValidation = Joi.object({
    createdBy: objectIdValidator.required(),

    title: Joi.string().required(),

    description: Joi.string()
        .required(),

        dueDate: Joi.date()
        .greater('now')
        .required()
        .messages({
          'date.greater': 'Due date must be in the future',
          'any.required': 'Due date is required'
        }),

    status: Joi.string().required(),

    file: Joi.array().items(Joi.string().uri()).required(),

});

export const teamValidation = Joi.object({
    projectId: objectIdValidator.required(),
    userId: objectIdValidator.required(),

});
