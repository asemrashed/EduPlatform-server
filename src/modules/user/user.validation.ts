import { z } from 'zod';

const createUserZodSchema = z.object({
  body: z.object({
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(['admin', 'instructor', 'student']).optional(),
  }),
});

const updateUserZodSchema = z.object({
  body: z.object({
    firstName: z.string().min(2).optional(),
    lastName: z.string().min(2).optional(),
    role: z.enum(['admin', 'instructor', 'student']).optional(),
    isActive: z.boolean().optional(),
    avatar: z.string().optional(),
    phone: z.string().optional(),
    password: z.string().min(6).optional(),
  }),
});

export const UserValidation = {
  createUserZodSchema,
  updateUserZodSchema,
};
