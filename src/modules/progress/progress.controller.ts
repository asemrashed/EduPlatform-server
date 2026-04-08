import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import { ProgressService } from './progress.service';
import sendResponse from '../../utils/sendResponse';

const markLessonComplete = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  const result = await ProgressService.markLessonComplete(userId, req.body);
  sendResponse(res, { statusCode: 200, success: true, message: 'Lesson marked as complete', data: result });
});

const getCourseProgress = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  const result = await ProgressService.getCourseProgress(userId, req.params.courseId);
  sendResponse(res, { statusCode: 200, success: true, message: 'Progress fetched', data: result });
});

export const ProgressController = {
  markLessonComplete,
  getCourseProgress
};
