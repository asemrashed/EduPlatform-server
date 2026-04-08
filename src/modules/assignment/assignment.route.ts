import express from 'express';
import { AssignmentController } from './assignment.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post('/', auth('admin', 'instructor'), AssignmentController.createAssignment);
router.get('/', AssignmentController.getAllAssignments);
router.post('/:id/submit', auth('student'), AssignmentController.submitAssignment);

export const AssignmentRoutes = router;
