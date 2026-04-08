import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import { PaymentService } from './payment.service';
import sendResponse from '../../utils/sendResponse';

const initializePayment = catchAsync(async (req: Request, res: Response) => {
  req.body.studentId = req.user?.userId;
  const result = await PaymentService.initializePayment(req.body);
  sendResponse(res, { statusCode: 200, success: true, message: 'Payment initialized', data: result });
});

const verifyPayment = catchAsync(async (req: Request, res: Response) => {
  const result = await PaymentService.verifyPayment(req.body.transactionId);
  sendResponse(res, { statusCode: 200, success: true, message: 'Payment verified', data: result });
});

export const PaymentController = {
  initializePayment,
  verifyPayment
};
