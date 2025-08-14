// validations/task.validation.ts
import Joi from "joi";

export const taskValidationSchema = Joi.object({
  projectId: Joi.string().hex().length(24).required(),

  title: Joi.string().trim().required().messages({
    "string.empty": "Title is required",
  }),

  description: Joi.string().trim().required().messages({
    "string.empty": "Description is required",
  }),

  assignee: Joi.array().items(Joi.string().required()).min(1).required().messages({
    "array.base": "Assignee must be an array",
    "array.min": "At least one assignee is required",
  }),

  dueDate: Joi.date().iso().greater("now").required().messages({
    "date.greater": "Due date must be in the future",
    "date.base": "Due date must be a valid date",
  }),

  priority: Joi.string()
    .valid("low", "medium", "high")
    .required()
    .messages({
      "any.only": "Priority must be one of: low, medium, high",
    }),

  file: Joi.array().items(Joi.string()).optional(),

  status: Joi.string()
    .valid("toDo", "inProgress", "done")
    .optional(),
});



export const taskHistoryValidationSchema = Joi.object({
  projectId: Joi.string().hex().length(24).required(),

  taskId: Joi.string().hex().length(24).required(),

  updates: Joi.array()
    .items(
      Joi.object({
        description: Joi.string().required(),
        updatedAt: Joi.date().optional(),
      })
    )
    .min(1)
    .required(),
});