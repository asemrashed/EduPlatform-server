import express from 'express';
import { ExamController } from './exam.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post('/', auth('admin', 'instructor'), ExamController.createExam);
router.get('/', ExamController.getAllExams);
router.get('/:id', ExamController.getExamById);
router.post('/:id/submit', auth('student'), ExamController.submitExam);

export const ExamRoutes = router;
