const Joi = require('joi');

const taskValidation = {
  create: Joi.object({
    title: Joi.string().required().max(100),
    description: Joi.string().max(500),
    status: Joi.string().valid('pending', 'in-progress', 'completed').default('pending'),
    dueDate: Joi.date().required()
  }),
  
  update: Joi.object({
    title: Joi.string().max(100),
    description: Joi.string().max(500),
    status: Joi.string().valid('pending', 'in-progress', 'completed'),
    dueDate: Joi.date()
  }).min(1)
};

const userValidation = {
  register: Joi.object({
    name: Joi.string().required().min(2).max(50),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
  }),
  
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  })
};

module.exports = { taskValidation, userValidation };