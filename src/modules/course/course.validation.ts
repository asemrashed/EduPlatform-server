import { z } from 'zod';

const createCourseZodSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    description: z.string().optional(),
    price: z.number().optional(),
    category: z.string().optional(),
  }),
});

const updateCourseZodSchema = z.object({
  body: z.object({
    title: z.string().min(2).optional(),
    description: z.string().optional(),
    price: z.number().optional(),
    category: z.string().optional(),
    isPublished: z.boolean().optional(),
  }),
});

const createChapterZodSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    description: z.string().optional(),
    order: z.number().optional(),
  }),
});

const createLessonZodSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    description: z.string().optional(),
    videoUrl: z.string().optional(),
    content: z.string().optional(),
    order: z.number().optional(),
    isFree: z.boolean().optional(),
  }),
});

export const CourseValidation = {
  createCourseZodSchema,
  updateCourseZodSchema,
  createChapterZodSchema,
  createLessonZodSchema
};
