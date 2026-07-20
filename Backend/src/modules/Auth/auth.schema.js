const { z } = require('zod');

const loginSchema = {
  body: z.object({
    email: z.string().email({ message: 'Valid email is required' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters long' })
  })
};

const registerSchema = {
  body: z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters long' }),
    email: z.string().email({ message: 'Valid email is required' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
    role: z.enum(['admin', 'user']).optional()
  })
};

module.exports = {
  loginSchema,
  registerSchema
};
