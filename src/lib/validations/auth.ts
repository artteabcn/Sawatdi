import { z } from 'zod';

const email = z.string().trim().toLowerCase().email('email').max(254);

export const LoginSchema = z.object({
  email,
  password: z.string().min(1, 'password').max(200),
  displayName: z.string()
});

export const SignupSchema = z.object({
  email,
  password: z.string().min(8, 'password').max(200),
  displayName: z.string().trim().min(2, 'displayName').max(60)
});

export type AuthInput = z.input<typeof SignupSchema>;

export const ForgotSchema = z.object({ email });
export const NewPasswordSchema = z.object({ password: z.string().min(8, 'password').max(200) });
export const ResetSchema = NewPasswordSchema.extend({ token: z.string().min(32).max(128), });
