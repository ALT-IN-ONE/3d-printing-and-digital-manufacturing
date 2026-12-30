import { z } from 'zod';

const environmentSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  DATABASE_URL: z.url().startsWith('postgresql://'),
});

export function validateEnvironment(values: Record<string, unknown>) {
  const result = environmentSchema.safeParse(values);
  if (!result.success) {
    throw new Error(
      'API configuration is invalid. Check PORT and DATABASE_URL in .env.',
    );
  }
  return result.data;
}
