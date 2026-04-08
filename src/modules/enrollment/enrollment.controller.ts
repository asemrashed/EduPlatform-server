import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import { EnrollmentService } from './enrollment.service';
import sendResponse from '../../utils/sendResponse';

const enrollStudent = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  const result = await EnrollmentService.enrollStudent(userId, req.body);
  sendResponse(res, { statusCode: 201, success: true, message: 'Enrolled successfully', data: result });
});

const getMyEnrollments = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  const result = await EnrollmentService.getEnrollmentsByStudent(userId);
  sendResponse(res, { statusCode: 200, success: true, message: 'Enrollments fetched', data: result });
});

const getCourseEnrollments = catchAsync(async (req: Request, res: Response) => {
  const result = await EnrollmentService.getEnrollmentsByCourse(req.params.courseId);
  sendResponse(res, { statusCode: 200, success: true, message: 'Course enrollments fetched', data: result });
});

export const EnrollmentController = {
  enrollStudent,
  getMyEnrollments,
  getCourseEnrollments
};
