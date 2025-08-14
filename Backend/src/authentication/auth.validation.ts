import Joi from 'joi';

export const registerValidation = Joi.object({
  name: Joi.string().min(2).max(50).required(),

  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .required(),

  phone: Joi.string()
    // .pattern(/^[0-9]{10}$/)
    // .required()
    .messages({
      'string.pattern.base': 'Phone number must be exactly 10 digits.',
    }),

  profile: Joi.string().uri().optional(),

  gender: Joi.string()
    .valid('male', 'female'),
    // .required(),

  DOB: Joi.string(),
    // .required(),

  role: Joi.string()
    .valid('Admin', 'User', 'Project Manager')
    .required(),
    
  city: Joi.string(),
    // .required(),

  state: Joi.string(),
    // .required(),

  token: Joi.string().optional(),

  resetToken: Joi.string().optional()
});
