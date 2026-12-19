import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'auth.errors.emailRequired')
    .email('auth.errors.emailInvalid'),
  password: z
    .string()
    .trim()
    .min(1, 'auth.errors.passwordRequired')
    .min(6, 'auth.errors.passwordMin'),
  rememberMe: z.boolean(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
