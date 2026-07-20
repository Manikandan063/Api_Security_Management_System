const { z } = require('zod');

const blockIPSchema = {
  body: z.object({
    applicationId: z.string().uuid({ message: 'Valid application ID is required' }),
    ipAddress: z.string().min(7, { message: 'Valid IP Address is required' }),
    reason: z.string().optional(),
    expiresAt: z.string().datetime().optional()
  })
};

const unblockIPSchema = {
  params: z.object({
    id: z.string().uuid({ message: 'Invalid blocked IP record ID' })
  })
};

const getBlockedIPsSchema = {
  query: z.object({
    applicationId: z.string().uuid({ message: 'Valid application ID is required' })
  })
};

module.exports = {
  blockIPSchema,
  unblockIPSchema,
  getBlockedIPsSchema
};
