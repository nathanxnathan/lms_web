"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ApiResponse } from "../components/api-response";
import { CourseSelect } from "../components/course-select";
import { DepartmentSelect } from "../components/department-select";
import { getCourses, type Course } from "../lib/api/courses";
import {
  getDepartments,
  type Department,
} from "../lib/api/departments";
import {
  createEnrollment,
  type EnrollmentPayload,
} from "../lib/api/enrollments";
import type { ApiResult } from "../lib/api";

const inputClassName =
  "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function extractArray(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  if (!isRecord(value)) return [];

  if (Array.isArray(value.data)) return value.data;
  if (Array.isArray(value.courses)) return value.courses;
  return [];
}

function normalizeDepartments(value: unknown): Department[] {
  return extractArray(value).flatMap((item) => {
    if (!isRecord(item)) return [];
    const id = item.id ?? item.departmentId;
    const name = item.name ?? item.departmentName;
    if (typeof id !== "string" || typeof name !== "string") return [];
    return [{ id, name }];
  });
}

function normalizeCourses(value: unknown): Course[] {
  return extractArray(value).flatMap((item) => {
    if (!isRecord(item)) return [];
    const id = item.id ?? item.courseId;
    const name = item.name ?? item.courseName ?? item.title;
    if (typeof id !== "string" || typeof name !== "string") return [];
    const code =
      typeof item.code === "string"
        ? item.code
        : typeof item.courseCode === "string"
          ? item.courseCode
          : undefined;
    return [{ id, name, code }];
  });
}

export default function Home() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoadingDepartments, setIsLoadingDepartments] = useState(true);
  const [isLoadingCourses, setIsLoadingCourses] = useState(true);

  const [departmentId, setDepartmentId] = useState("");
  const [firstName, setFirstName] = useState("Nathan");
  const [lastName, setLastName] = useState("Smith");
  const [email, setEmail] = useState("nathan@example.com");
  const [courseIds, setCourseIds] = useState<string[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enrollmentResult, setEnrollmentResult] =
    useState<ApiResult<unknown> | null>(null);

  useEffect(() => {
    async function loadInitialData() {
      const [departmentResult, courseResult] = await Promise.all([
        getDepartments(),
        getCourses(),
      ]);
      setDepartments(normalizeDepartments(departmentResult.data));
      setCourses(normalizeCourses(courseResult.data));
      setIsLoadingDepartments(false);
      setIsLoadingCourses(false);
    }

    void loadInitialData();
  }, []);

  async function handleEnrollment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setEnrollmentResult(null);

    const payload: EnrollmentPayload = {
      firstName,
      lastName,
      email,
      departmentId,
      courseIds,
    };
    const result = await createEnrollment(payload);
    setEnrollmentResult(result);
    setIsSubmitting(false);
  }

  const payload: EnrollmentPayload = {
    firstName,
    lastName,
    email,
    departmentId,
    courseIds,
  };

  return (
    <main className="min-h-screen bg-[#f7f8fc] px-5 py-8 text-slate-950 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-9 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white shadow-lg shadow-indigo-200">
              E
            </span>
            <span className="text-lg font-semibold tracking-tight">EnrollLab</span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-medium text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Local API
          </span>
        </header>

        <section className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
            Enrollment API
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Test an enrollment
          </h1>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-7">
              <h2 className="text-lg font-semibold">Enrollment details</h2>
              <p className="mt-1 text-sm text-slate-500">
                Choose a department and courses, then submit the enrollment.
              </p>
            </div>

            <form onSubmit={handleEnrollment} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  First name
                  <input
                    className={inputClassName}
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    autoComplete="given-name"
                    required
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  Last name
                  <input
                    className={inputClassName}
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    autoComplete="family-name"
                    required
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-slate-700">
                Email address
                <input
                  className={inputClassName}
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </label>

              <DepartmentSelect
                departments={departments}
                value={departmentId}
                onChange={setDepartmentId}
                isLoading={isLoadingDepartments}
              />

              <CourseSelect
                courses={courses}
                value={courseIds}
                onChange={setCourseIds}
                isLoading={isLoadingCourses}
              />

              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  isLoadingDepartments ||
                  isLoadingCourses ||
                  !departmentId ||
                  courseIds.length === 0
                }
                className="flex h-12 w-full items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending enrollment…" : "Send enrollment"}
              </button>
            </form>
          </section>

          <aside className="space-y-6">
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-semibold">Request preview</h2>
                <p className="mt-1 font-mono text-xs text-slate-500">
                  POST /api/enrollments/
                </p>
              </div>
              <pre className="overflow-x-auto bg-slate-950 p-5 text-xs leading-6 text-indigo-100 sm:p-6">
                <code>{JSON.stringify(payload, null, 2)}</code>
              </pre>
            </section>
            <ApiResponse result={enrollmentResult} />
          </aside>
        </div>
      </div>
    </main>
  );
}
