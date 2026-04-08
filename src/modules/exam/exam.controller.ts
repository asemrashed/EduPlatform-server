import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import { ExamService } from './exam.service';
import sendResponse from '../../utils/sendResponse';

const createExam = catchAsync(async (req: Request, res: Response) => {
  const result = await ExamService.createExam(req.body);
  sendResponse(res, { statusCode: 201, success: true, message: 'Exam created successfully', data: result });
});

const getAllExams = catchAsync(async (req: Request, res: Response) => {
  const result = await ExamService.getAllExams(req.query);
  sendResponse(res, { statusCode: 200, success: true, message: 'Exams fetched successfully', data: result.data, meta: result.meta });
});

const getExamById = catchAsync(async (req: Request, res: Response) => {
  const result = await ExamService.getExamById(req.params.id);
  sendResponse(res, { statusCode: 200, success: true, message: 'Exam fetched successfully', data: result });
});

const submitExam = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  const result = await ExamService.submitExam(req.params.id, userId, req.body);
  sendResponse(res, { statusCode: 201, success: true, message: 'Exam submitted successfully', data: result });
});

export const ExamController = {
  createExam,
  getAllExams,
  getExamById,
  submitExam
};
