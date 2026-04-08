import express from 'express';
import { AuthRoutes } from '../modules/auth/auth.route';
import { UserRoutes } from '../modules/user/user.route';
import { CourseRoutes } from '../modules/course/course.route';
import { ExamRoutes } from '../modules/exam/exam.route';
import { AssignmentRoutes } from '../modules/assignment/assignment.route';
import { EnrollmentRoutes } from '../modules/enrollment/enrollment.route';
import { ProgressRoutes } from '../modules/progress/progress.route';
import { PaymentRoutes } from '../modules/payment/payment.route';

const router = express.Router();

const moduleRoutes = [
  {
    path: '/auth',
    route: AuthRoutes,
  },
  {
    path: '/users',
    route: UserRoutes,
  },
  {
    path: '/courses',
    route: CourseRoutes,
  },
  {
    path: '/exams',
    route: ExamRoutes,
  },
  {
    path: '/assignments',
    route: AssignmentRoutes,
  },
  {
    path: '/enrollments',
    route: EnrollmentRoutes,
  },
  {
    path: '/progress',
    route: ProgressRoutes,
  },
  {
    path: '/payments',
    route: PaymentRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
