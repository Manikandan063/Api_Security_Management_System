const { z } = require('zod');
const STATUS = require('../../constants/status');

const createApiKeySchema = {
  body: z.object({
    applicationId: z.string().uuid({ message: 'Valid application ID is required' }),
    name: z.string().optional(),
    expiresAt: z.string().datetime().optional()
  })
};

const updateApiKeySchema = {
  params: z.object({
    id: z.string().uuid({ message: 'Invalid API key ID' })
  }),
  body: z.object({
    name: z.string().optional(),
    status: z.enum(Object.values(STATUS)).optional(),
    expiresAt: z.string().datetime().nullable().optional()
  })
};

const getApiKeySchema = {
  params: z.object({
    id: z.string().uuid({ message: 'Invalid API key ID' })
  })
};

const revokeApiKeySchema = {
  params: z.object({
    id: z.string().uuid({ message: 'Invalid API key ID' })
  })
};

module.exports = {
  createApiKeySchema,
  updateApiKeySchema,
  getApiKeySchema,
  revokeApiKeySchema
};
