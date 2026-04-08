import AppError from '../../utils/AppError';
import User, { IUser } from './user.model';
import bcrypt from 'bcryptjs';

const createUser = async (payload: Partial<IUser>) => {
  const isExistUser = await User.findOne({ email: payload.email?.toLowerCase() });
  if (isExistUser) {
    throw new AppError(409, 'User already exists');
  }

  if (payload.password) {
    payload.password = await bcrypt.hash(payload.password, 12);
  }

  const user = await User.create({
    ...payload,
    email: payload.email?.toLowerCase(),
  });

  return user;
};

const getAllUsers = async (query: any) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const filters: any = {};

  if (query.role) filters.role = query.role;
  if (query.search) {
    filters.$or = [
      { firstName: { $regex: query.search, $options: 'i' } },
      { lastName: { $regex: query.search, $options: 'i' } },
      { email: { $regex: query.search, $options: 'i' } },
    ];
  }

  const [users, total] = await Promise.all([
    User.find(filters).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filters),
  ]);

  return {
    meta: {
      page,
      limit,
      total,
    },
    data: users,
  };
};

const getUserById = async (id: string) => {
  const user = await User.findById(id).select('-password');
  if (!user) {
    throw new AppError(404, 'User not found');
  }
  return user;
};

const updateUser = async (id: string, payload: Partial<IUser>) => {
  if (payload.password) {
    payload.password = await bcrypt.hash(payload.password, 12);
  }

  const user = await User.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).select('-password');

  if (!user) {
    throw new AppError(404, 'User not found');
  }

  return user;
};

const deleteUser = async (id: string) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    throw new AppError(404, 'User not found');
  }
  return user;
};

const checkExists = async (query: any) => {
  if (query.email) {
    const existingUser = await User.findOne({ email: query.email.toLowerCase() });
    return { exists: !!existingUser };
  }

  if (query.phone) {
    const cleanPhone = query.phone.replace(/[\s\-\(\)]/g, '');
    const existingUser = await User.findOne({ phone: cleanPhone });
    return { exists: !!existingUser };
  }
  
  return { exists: false };
};

export const UserService = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  checkExists
};
