import { apiRequest, type ApiResult } from "../api";

export type Course = {
  id: string;
  name: string;
  code?: string;
  departmentIds: string[];
};

type CourseRecord = {
  id?: string;
  courseId?: string;
  name?: string;
  courseName?: string;
  title?: string;
  code?: string;
  courseCode?: string;
  departmentId?: string;
  departmentIds?: string[];
  departments?: Array<string | { id?: string; departmentId?: string }>;
};

export type CoursesResponse =
  | CourseRecord[]
  | { data: CourseRecord[] }
  | { courses: CourseRecord[] };

export async function getCourses(): Promise<ApiResult<CoursesResponse>> {
  return apiRequest<CoursesResponse>("/api/courses");
}

