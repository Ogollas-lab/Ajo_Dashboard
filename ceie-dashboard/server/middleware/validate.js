import { z } from 'zod';

export const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid request data',
          details: err.errors
        }
      });
    }
    return res.status(400).json({ success: false, error: { code: 'BAD_REQUEST', message: 'Invalid request' } });
  }
};

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8)
  })
});

// Example for future endpoints like creating an alert
export const createAlertSchema = z.object({
  body: z.object({
    type: z.string(),
    severity: z.enum(['INFO', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
    description: z.string()
  })
});
