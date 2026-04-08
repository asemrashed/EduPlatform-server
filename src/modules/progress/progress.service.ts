import AppError from '../../utils/AppError';
import ChapterProgress from './chapterProgress.model';
import CourseProgress from './courseProgress.model';
import UserProgress from './userProgress.model'; // lesson progress inside if they named it UserProgress

const markLessonComplete = async (studentId: string, payload: any) => {
  const { lessonId, chapterId, courseId } = payload;

  const progress = await UserProgress.findOneAndUpdate(
    { student: studentId, lesson: lessonId },
    { student: studentId, lesson: lessonId, chapter: chapterId, course: courseId, isCompleted: true },
    { new: true, upsert: true }
  );

  return progress;
};

const getCourseProgress = async (studentId: string, courseId: string) => {
  const progress = await CourseProgress.findOne({ student: studentId, course: courseId });
  return progress;
};

export const ProgressService = {
  markLessonComplete,
  getCourseProgress
};
