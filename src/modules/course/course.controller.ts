import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import { CourseService } from './course.service';
import sendResponse from '../../utils/sendResponse';

const createCourse = catchAsync(async (req: Request, res: Response) => {
  const result = await CourseService.createCourse(req.body);
  sendResponse(res, { statusCode: 201, success: true, message: 'Course created successfully', data: result });
});

const getAllCourses = catchAsync(async (req: Request, res: Response) => {
  const result = await CourseService.getAllCourses(req.query);
  sendResponse(res, { statusCode: 200, success: true, message: 'Courses fetched successfully', meta: result.meta, data: result.data });
});

const getCourseById = catchAsync(async (req: Request, res: Response) => {
  const result = await CourseService.getCourseById(req.params.id);
  sendResponse(res, { statusCode: 200, success: true, message: 'Course fetched successfully', data: result });
});

const updateCourse = catchAsync(async (req: Request, res: Response) => {
  const result = await CourseService.updateCourse(req.params.id, req.body);
  sendResponse(res, { statusCode: 200, success: true, message: 'Course updated successfully', data: result });
});

const deleteCourse = catchAsync(async (req: Request, res: Response) => {
  const result = await CourseService.deleteCourse(req.params.id);
  sendResponse(res, { statusCode: 200, success: true, message: 'Course deleted successfully', data: result });
});

const createChapter = catchAsync(async (req: Request, res: Response) => {
  const result = await CourseService.createChapter(req.params.courseId, req.body);
  sendResponse(res, { statusCode: 201, success: true, message: 'Chapter created successfully', data: result });
});

const createLesson = catchAsync(async (req: Request, res: Response) => {
  const result = await CourseService.createLesson(req.params.chapterId, req.body);
  sendResponse(res, { statusCode: 201, success: true, message: 'Lesson created successfully', data: result });
});

const uploadThumbnail = catchAsync(async (req: Request, res: Response) => {
  if (!req.file) throw new Error('File is missing');
  
  const result = await CourseService.uploadCourseThumbnail(
    req.params.id,
    req.file.buffer,
    req.file.originalname
  );
  
  sendResponse(res, { statusCode: 200, success: true, message: 'Thumbnail uploaded', data: result });
});

export const CourseController = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  createChapter,
  createLesson,
  uploadThumbnail
};
