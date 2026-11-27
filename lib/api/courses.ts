import { apiRequest, type ApiResult } from "../api";

export type Course = {
  id: string;
  name: string;
  code?: string;
};

export type CoursesResponse =
  | Course[]
  | { data: Course[] }
  | { courses: Course[] };

export async function getCourses(): Promise<ApiResult<CoursesResponse>> {
  return apiRequest<CoursesResponse>("/api/courses");
}

