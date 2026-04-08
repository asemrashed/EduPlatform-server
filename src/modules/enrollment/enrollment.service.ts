import AppError from '../../utils/AppError';
import Enrollment from './enrollment.model';
import Course from '../course/course.model';

const enrollStudent = async (studentId: string, payload: any) => {
  const { courseId } = payload;
  const course = await Course.findById(courseId);
  
  if (!course) throw new AppError(404, 'Course not found');

  const existingEnrollment = await Enrollment.findOne({ student: studentId, course: courseId });
  if (existingEnrollment) {
    throw new AppError(400, 'Student is already enrolled in this course');
  }

  const enrollment = await Enrollment.create({
    student: studentId,
    course: courseId,
    status: 'enrolled', // defaults to enrolled for free courses, or pending if payable later. Assuming 'active' or 'enrolled'.
    pricePaid: course.price || 0,
  });

  return enrollment;
};

const getEnrollmentsByStudent = async (studentId: string) => {
  const enrollments = await Enrollment.find({ student: studentId })
    .populate('course')
    .sort({ createdAt: -1 });

  return enrollments;
};

const getEnrollmentsByCourse = async (courseId: string) => {
  const enrollments = await Enrollment.find({ course: courseId }).populate('student');
  return enrollments;
};

export const EnrollmentService = {
  enrollStudent,
  getEnrollmentsByStudent,
  getEnrollmentsByCourse
};
