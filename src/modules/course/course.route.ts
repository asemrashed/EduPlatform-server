import express from 'express';
import { CourseController } from './course.controller';
import validateRequest from '../../middlewares/validateRequest';
import { CourseValidation } from './course.validation';
import auth from '../../middlewares/auth';
import { upload } from '../../utils/upload';

const router = express.Router();

router.post(
  '/',
  auth('admin', 'instructor'),
  validateRequest(CourseValidation.createCourseZodSchema),
  CourseController.createCourse
);

router.get('/', CourseController.getAllCourses);

router.get('/:id', CourseController.getCourseById);

router.patch(
  '/:id',
  auth('admin', 'instructor'),
  validateRequest(CourseValidation.updateCourseZodSchema),
  CourseController.updateCourse
);

router.delete('/:id', auth('admin', 'instructor'), CourseController.deleteCourse);

// Chapters and Lessons sub-routes
router.post(
  '/:courseId/chapters',
  auth('admin', 'instructor'),
  validateRequest(CourseValidation.createChapterZodSchema),
  CourseController.createChapter
);

router.post(
  '/chapters/:chapterId/lessons',
  auth('admin', 'instructor'),
  validateRequest(CourseValidation.createLessonZodSchema),
  CourseController.createLesson
);

// File upload route
router.post(
  '/:id/thumbnail',
  auth('admin', 'instructor'),
  upload.single('thumbnail'),
  CourseController.uploadThumbnail
);

export const CourseRoutes = router;
