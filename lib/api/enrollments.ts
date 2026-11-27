import { apiRequest, type ApiResult } from "../api";

export type EnrollmentPayload = {
  firstName: string;
  lastName: string;
  email: string;
  departmentId: string;
  courseIds: string[];
};

export async function createEnrollment(
  payload: EnrollmentPayload,
): Promise<ApiResult> {
  return apiRequest("/api/enrollments/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
