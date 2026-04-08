import AppError from '../../utils/AppError';
import Course from './course.model';
import Chapter from './chapter.model';
import Lesson from './lesson.model';
import { uploadToCloudinary } from '../../utils/upload';

const createCourse = async (payload: any) => {
  const course = await Course.create(payload);
  return course;
};

const getAllCourses = async (query: any) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const filters: any = {};
  if (query.isPublished) filters.isPublished = query.isPublished === 'true';

  const [courses, total] = await Promise.all([
    Course.find(filters).populate('category').sort({ createdAt: -1 }).skip(skip).limit(limit),
    Course.countDocuments(filters),
  ]);

  return {
    meta: { page, limit, total },
    data: courses,
  };
};

const getCourseById = async (id: string) => {
  const course = await Course.findById(id).populate('category');
  if (!course) throw new AppError(404, 'Course not found');
  
  // Get chapters
  const chapters = await Chapter.find({ course: id }).sort({ order: 1 });
  const courseData = course.toObject();
  
  // Attach chapters
  (courseData as any).chapters = chapters;
  return courseData;
};

const updateCourse = async (id: string, payload: any) => {
  const course = await Course.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!course) throw new AppError(404, 'Course not found');
  return course;
};

const deleteCourse = async (id: string) => {
  const course = await Course.findByIdAndDelete(id);
  if (!course) throw new AppError(404, 'Course not found');
  // Delete related chapters and lessons
  await Chapter.deleteMany({ course: id });
  await Lesson.deleteMany({ course: id });
  return course;
};

const createChapter = async (courseId: string, payload: any) => {
  const course = await Course.findById(courseId);
  if (!course) throw new AppError(404, 'Course not found');

  const chapter = await Chapter.create({ ...payload, course: courseId });
  return chapter;
};

const createLesson = async (chapterId: string, payload: any) => {
  const chapter = await Chapter.findById(chapterId);
  if (!chapter) throw new AppError(404, 'Chapter not found');

  const lesson = await Lesson.create({ ...payload, chapter: chapterId, course: chapter.course });
  return lesson;
};

const uploadCourseThumbnail = async (id: string, fileBuffer: Buffer, fileName: string) => {
  const course = await Course.findById(id);
  if (!course) throw new AppError(404, 'Course not found');

  const result = await uploadToCloudinary(fileBuffer, `courses/${id}`, fileName);
  course.thumbnailUrl = result.secure_url;
  await course.save();

  return course;
};

export const CourseService = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  createChapter,
  createLesson,
  uploadCourseThumbnail
};
