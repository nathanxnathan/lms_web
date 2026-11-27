import { apiRequest, type ApiResult } from "../api";

export type Department = {
  id: string;
  name: string;
};

export type DepartmentsResponse = Department[] | { data: Department[] };

export async function getDepartments(): Promise<ApiResult<DepartmentsResponse>> {
  return apiRequest<DepartmentsResponse>("/api/departments");
}

