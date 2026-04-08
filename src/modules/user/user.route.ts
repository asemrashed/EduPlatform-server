import express from 'express';
import { UserController } from './user.controller';
import validateRequest from '../../middlewares/validateRequest';
import { UserValidation } from './user.validation';
import auth from '../../middlewares/auth';

const router = express.Router();

router.get('/check-exists', UserController.getAllUsers);

router.post(
  '/',
  auth('admin'), // only admin can create user manually
  validateRequest(UserValidation.createUserZodSchema),
  UserController.createUser
);

router.get('/', auth('admin'), UserController.getAllUsers);

router.get('/:id', auth('admin', 'instructor', 'student'), UserController.getUserById);

router.patch(
  '/:id',
  auth('admin', 'instructor', 'student'),
  validateRequest(UserValidation.updateUserZodSchema),
  UserController.updateUser
);

router.delete('/:id', auth('admin'), UserController.deleteUser);

export const UserRoutes = router;
