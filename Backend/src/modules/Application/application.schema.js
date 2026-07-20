const { z } = require('zod');
const STATUS = require('../../constants/status');

const createApplicationSchema = {
  body: z.object({
    name: z.string().min(3, { message: 'Application name must be at least 3 characters long' }),
    description: z.string().optional(),
    url: z.string().url({ message: 'Must be a valid URL' }).optional()
  })
};

const updateApplicationSchema = {
  params: z.object({
    id: z.string().uuid({ message: 'Invalid application ID' })
  }),
  body: z.object({
    name: z.string().min(3).optional(),
    description: z.string().optional(),
    url: z.string().url().optional(),
    status: z.enum(Object.values(STATUS)).optional()
  })
};

const getApplicationSchema = {
  params: z.object({
    id: z.string().uuid({ message: 'Invalid application ID' })
  })
};

module.exports = {
  createApplicationSchema,
  updateApplicationSchema,
  getApplicationSchema
};
