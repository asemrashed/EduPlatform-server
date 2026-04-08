import express from 'express';
import { ProgressController } from './progress.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post('/mark-complete', auth('student'), ProgressController.markLessonComplete);
router.get('/course/:courseId', auth('student'), ProgressController.getCourseProgress);

export const ProgressRoutes = router;
