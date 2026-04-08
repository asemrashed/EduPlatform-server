import AppError from '../../utils/AppError';
import Assignment from './assignment.model';
import AssignmentSubmission from './assignmentSubmission.model';

const createAssignment = async (payload: any) => {
  const assignment = await Assignment.create(payload);
  return assignment;
};

const getAllAssignments = async (query: any) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const filters: any = {};
  if (query.course) filters.course = query.course;

  const [assignments, total] = await Promise.all([
    Assignment.find(filters).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Assignment.countDocuments(filters),
  ]);

  return { meta: { page, limit, total }, data: assignments };
};

const submitAssignment = async (assignmentId: string, studentId: string, payload: any) => {
  const assignment = await Assignment.findById(assignmentId);
  if (!assignment) throw new AppError(404, 'Assignment not found');

  const submission = await AssignmentSubmission.create({
    assignment: assignmentId,
    student: studentId,
    ...payload
  });

  return submission;
};

export const AssignmentService = {
  createAssignment,
  getAllAssignments,
  submitAssignment
};
