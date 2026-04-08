import AppError from '../../utils/AppError';
import { jwtHelpers } from '../../utils/jwtHelpers';
import config from '../../config';
import User from '../user/user.model';
import bcrypt from 'bcryptjs';

const registerUser = async (payload: any) => {
  const isExistUser = await User.findOne({ email: payload.email });
  if (isExistUser) {
    throw new AppError(400, 'User already exists');
  }

  // Hash password
  payload.password = await bcrypt.hash(payload.password, 12);

  const user = await User.create(payload);

  return { user };
};

const loginUser = async (payload: any) => {
  const { email, password } = payload;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new AppError(404, 'User does not exist');
  }

  const isPasswordMatched = await bcrypt.compare(password, user.password);
  if (!isPasswordMatched) {
    throw new AppError(401, 'Invalid credentials');
  }

  // Create token
  const accessToken = jwtHelpers.createToken(
    { userId: user._id, role: user.role, email: user.email },
    config.jwt.secret as string,
    config.jwt.expires_in as string
  );

  const refreshToken = jwtHelpers.createToken(
    { userId: user._id, role: user.role, email: user.email },
    config.jwt.refresh_secret as string,
    config.jwt.refresh_expires_in as string
  );

  // Remove password from output
  const userOutput = user.toObject();
  delete userOutput.password;

  return {
    accessToken,
    refreshToken,
    user: userOutput,
  };
};

const refreshToken = async (token: string) => {
  let verifiedToken = null;
  try {
    verifiedToken = jwtHelpers.verifyToken(token, config.jwt.refresh_secret as string) as any;
  } catch (err) {
    throw new AppError(401, 'Invalid refresh token');
  }

  const { userId } = verifiedToken;
  const isUserExist = await User.findById(userId);
  if (!isUserExist) {
    throw new AppError(404, 'User does not exist');
  }

  const newAccessToken = jwtHelpers.createToken(
    { userId: isUserExist._id, role: isUserExist.role, email: isUserExist.email },
    config.jwt.secret as string,
    config.jwt.expires_in as string
  );

  return {
    accessToken: newAccessToken,
  };
};

export const AuthService = {
  registerUser,
  loginUser,
  refreshToken,
};
