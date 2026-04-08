import express from 'express';
import { EnrollmentController } from './enrollment.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post('/', auth('student'), EnrollmentController.enrollStudent);
router.get('/my-enrollments', auth('student'), EnrollmentController.getMyEnrollments);
router.get('/course/:courseId', auth('admin', 'instructor'), EnrollmentController.getCourseEnrollments);

export const EnrollmentRoutes = router;
