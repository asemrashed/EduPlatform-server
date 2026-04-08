import { ErrorRequestHandler, NextFunction, Request, Response } from 'express';
import config from '../config';
import { ZodError } from 'zod';
import AppError from '../utils/AppError';
import { errorLogger } from '../config/logger';

const globalErrorHandler: ErrorRequestHandler = (
  error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (config.env === 'development') {
    errorLogger.error(`Global Error:`, error);
  } else {
    errorLogger.error(`Global Error:`, error);
  }

  let statusCode = 500;
  let message = 'Something went wrong!';
  let errorMessages: { path: string | number; message: string }[] = [];

  if (error instanceof ZodError) {
    statusCode = 400;
    message = 'Validation Error';
    errorMessages = error.issues.map((issue) => {
      return {
        path: issue.path[issue.path.length - 1],
        message: issue.message,
      };
    });
  } else if (error?.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Error';
    errorMessages = Object.values(error.errors).map(
      (val: any) => {
        return {
          path: val?.path,
          message: val?.message,
        };
      }
    );
  } else if (error?.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid ID';
    errorMessages = [
      {
        path: error.path,
        message: 'Invalid ObjectId',
      },
    ];
  } else if (error?.code === 11000) {
    statusCode = 409;
    message = 'Duplicate Entry';
    errorMessages = [
      {
        path: '',
        message: error.message,
      },
    ];
  } else if (error instanceof AppError) {
    statusCode = error?.statusCode;
    message = error.message;
    errorMessages = error?.message
      ? [
          {
            path: '',
            message: error?.message,
          },
        ]
      : [];
  } else if (error instanceof Error) {
    message = error?.message;
    errorMessages = error?.message
      ? [
          {
            path: '',
            message: error?.message,
          },
        ]
      : [];
  }

  res.status(statusCode).json({
    success: false,
    message,
    errorMessages,
    stack: config.env !== 'production' ? error?.stack : undefined,
  });
};

export default globalErrorHandler;
