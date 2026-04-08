import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import { AssignmentService } from './assignment.service';
import sendResponse from '../../utils/sendResponse';

const createAssignment = catchAsync(async (req: Request, res: Response) => {
  const result = await AssignmentService.createAssignment(req.body);
  sendResponse(res, { statusCode: 201, success: true, message: 'Assignment created', data: result });
});

const getAllAssignments = catchAsync(async (req: Request, res: Response) => {
  const result = await AssignmentService.getAllAssignments(req.query);
  sendResponse(res, { statusCode: 200, success: true, message: 'Assignments fetched', data: result.data, meta: result.meta });
});

const submitAssignment = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  const result = await AssignmentService.submitAssignment(req.params.id, userId, req.body);
  sendResponse(res, { statusCode: 201, success: true, message: 'Submitted', data: result });
});

export const AssignmentController = {
  createAssignment,
  getAllAssignments,
  submitAssignment
};
