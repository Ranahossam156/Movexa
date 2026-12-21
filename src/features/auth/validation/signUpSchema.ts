import { z } from 'zod';

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2, 'auth.errors.nameMin'),

    email: z
      .string()
      .trim()
      .min(1, 'auth.errors.emailRequired')
      .email('auth.errors.emailInvalid'),

    password: z
      .string()
      .min(1, 'auth.errors.passwordRequired')
      .min(6, 'auth.errors.passwordMin'),

    confirmPassword: z.string().min(1, 'auth.errors.confirmPasswordRequired'),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'auth.errors.passwordMismatch',
    path: ['confirmPassword'],
  });

export type SignUpFormValues = z.infer<typeof signUpSchema>;
