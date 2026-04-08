import AppError from '../../utils/AppError';
import Exam from './exam.model';
import Question from './question.model';
import ExamAttempt from './examAttempt.model';

const createExam = async (payload: any) => {
  const exam = await Exam.create(payload);
  return exam;
};

const getAllExams = async (query: any) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const filters: any = {};
  if (query.course) filters.course = query.course;

  const [exams, total] = await Promise.all([
    Exam.find(filters).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Exam.countDocuments(filters),
  ]);

  return { meta: { page, limit, total }, data: exams };
};

const getExamById = async (id: string) => {
  const exam = await Exam.findById(id);
  if (!exam) throw new AppError(404, 'Exam not found');
  
  const questions = await Question.find({ exam: id });
  return { ...exam.toObject(), questions };
};

const submitExam = async (examId: string, studentId: string, payload: any) => {
  const exam = await Exam.findById(examId);
  if (!exam) throw new AppError(404, 'Exam not found');

  const { answers } = payload;
  
  // Calculate score logic
  let score = 0;
  for (const answer of answers) {
    const question = await Question.findById(answer.questionId);
    if (question && question.correctAnswer === answer.selectedOption) {
       score += question.marks || 1;
    }
  }

  const result = score >= exam.passingScore ? 'passed' : 'failed';

  const attempt = await ExamAttempt.create({
    exam: examId,
    student: studentId,
    score,
    result,
    answers
  });

  return attempt;
};

export const ExamService = {
  createExam,
  getAllExams,
  getExamById,
  submitExam
};
