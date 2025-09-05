import Joi from 'joi';

const passwordPattern = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

export const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().pattern(passwordPattern).required(),
  firstName: Joi.string().required(),
  lastName: Joi.string().required()
});

export const createProjectSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow('', null),
  startDate: Joi.date().iso().optional(),
  endDate: Joi.date().iso().optional(),
  members: Joi.array().items(
    Joi.object({
      userId: Joi.string().guid({ version: ['uuidv4'] }).required(),
      role: Joi.string().valid('viewer','contributor','manager').optional()
    })
  ).optional()
});

export const bulkUpdateTasksSchema = Joi.object({
  updates: Joi.array().items(
    Joi.object({
      taskId: Joi.string().guid({ version: ['uuidv4'] }).required(),
      status: Joi.string().valid('todo','in_progress','review','done').required()
    })
  ).max(50).required()
});
