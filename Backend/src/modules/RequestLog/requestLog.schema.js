const { z } = require('zod');

const ingestLogSchema = {
  body: z.object({
    method: z.string(),
    endpoint: z.string(),
    statusCode: z.number(),
    responseTimeMs: z.number().optional(),
    ipAddress: z.string().optional(),
    userAgent: z.string().optional(),
    requestSize: z.number().optional(),
    responseSize: z.number().optional()
  })
};

const getLogsSchema = {
  query: z.object({
    applicationId: z.string().uuid({ message: 'Valid application ID is required' }),
    page: z.string().regex(/^\d+$/).optional(),
    limit: z.string().regex(/^\d+$/).optional()
  })
};

module.exports = {
  ingestLogSchema,
  getLogsSchema
};
