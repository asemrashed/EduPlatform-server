import { NextFunction, Request, Response } from 'express';
import AppError from '../utils/AppError';
import { jwtHelpers } from '../utils/jwtHelpers';
import config from '../config';
import User from '../modules/user/user.model';

const auth = (...requiredRoles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const tokenWithBearer = req.headers.authorization;
      if (!tokenWithBearer) {
        throw new AppError(401, 'You are not authorized');
      }

      const token = tokenWithBearer.split(' ')[1];
      if (!token) {
        throw new AppError(401, 'You are not authorized');
      }

      let verifiedToken = null;
      try {
        verifiedToken = jwtHelpers.verifyToken(token, config.jwt.secret as string) as any;
      } catch (err) {
        throw new AppError(401, 'Invalid or expired token');
      }

      const { userId, role } = verifiedToken;

      const isUserExist = await User.findById(userId);
      if (!isUserExist) {
        throw new AppError(404, 'User does not exist');
      }

      req.user = verifiedToken;

      if (requiredRoles.length && !requiredRoles.includes(role)) {
        throw new AppError(403, 'Forbidden access');
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;
