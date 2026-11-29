"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CourseSelect } from "../components/course-select";
import { DepartmentSelect } from "../components/department-select";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { getCourses, type Course } from "../lib/course/courses";
import {
  getDepartments,
  type Department,
} from "../lib/departments/departments";
import {
  createEnrollment,
  type EnrollmentPayload,
} from "../lib/enrollments/enrollments";
import type { ApiResult } from "../lib/api";

const inputClassName =
  "mt-2 h-12 w-full rounded-xl border border-[#dfe5dc] bg-white px-4 text-sm text-[#20372d] outline-none transition placeholder:text-[#9aa59b] focus:border-[#658269] focus:ring-4 focus:ring-[#e6ecdc]";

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

    const departmentIds = new Set<string>();
    if (typeof item.departmentId === "string") {
      departmentIds.add(item.departmentId);
    }
    if (Array.isArray(item.departmentIds)) {
      for (const departmentId of item.departmentIds) {
        if (typeof departmentId === "string") {
          departmentIds.add(departmentId);
        }
      }
    }
    if (Array.isArray(item.departments)) {
      for (const department of item.departments) {
        if (typeof department === "string") {
          departmentIds.add(department);
        } else if (isRecord(department)) {
          const departmentId = department.id ?? department.departmentId;
          if (typeof departmentId === "string") {
            departmentIds.add(departmentId);
          }
        }
      }
    }

    const code =
      typeof item.code === "string"
        ? item.code
        : typeof item.courseCode === "string"
          ? item.courseCode
          : undefined;
    return [{ id, name, code, departmentIds: Array.from(departmentIds) }];
  });
}

type FormMessage = {
  kind: "success" | "error";
  text: string;
};

function getSubmissionError(result: ApiResult): string {
  if (isRecord(result.data)) {
    const detail = result.data.message ?? result.data.error ?? result.data.detail;
    if (typeof detail === "string" && detail.trim()) {
      return `Enrollment wasn't submitted: ${detail}`;
    }
  }

  if (result.status !== null) {
    return `Enrollment wasn't submitted (HTTP ${result.status}). Please check the details and try again.`;
  }

  return `The enrollment service couldn't be reached: ${result.body}`;
}

export default function EnrollmentPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoadingOptions, setIsLoadingOptions] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [departmentId, setDepartmentId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [courseIds, setCourseIds] = useState<string[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState<FormMessage | null>(null);

  const availableCourses = departmentId
    ? courses.filter((course) => course.departmentIds.includes(departmentId))
    : [];

  useEffect(() => {
    async function loadOptions() {
      const [departmentResult, courseResult] = await Promise.all([
        getDepartments(),
        getCourses(),
      ]);

      setDepartments(normalizeDepartments(departmentResult.data));
      setCourses(normalizeCourses(courseResult.data));
      if (!departmentResult.ok || !courseResult.ok) {
        setLoadError(
          "We couldn't load all enrollment options. Please refresh the page to try again.",
        );
      }
      setIsLoadingOptions(false);
    }

    void loadOptions();
  }, []);

  async function handleEnrollment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFormMessage(null);

    const payload: EnrollmentPayload = {
      firstName,
      lastName,
      email,
      departmentId,
      courseIds,
    };
    const result = await createEnrollment(payload);

    setFormMessage(
      result.ok
        ? {
            kind: "success",
            text: "Thanks for your interest! Your enrollment has been submitted.",
          }
        : {
            kind: "error",
            text: getSubmissionError(result),
          },
    );
    setIsSubmitting(false);
  }

  function handleDepartmentChange(value: string) {
    setDepartmentId(value);
    setCourseIds([]);
  }

  return (
    <>
      <SiteHeader />
      <main className="min-h-[70vh] bg-[#fbfaf6] px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <header className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a27b2f]">
              Your next chapter
            </p>
            <h1 className="mt-3 font-serif text-4xl tracking-tight text-[#20372d] sm:text-5xl">
              Enrollment
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#657168] sm:text-base">
              We’re glad you’re here. Share a few details below to get started
              with your enrollment.
            </p>
          </header>

          <section className="rounded-3xl border border-[#e7e9e1] bg-white p-6 shadow-[0_16px_50px_rgba(39,70,51,0.06)] sm:p-9">
            <form onSubmit={handleEnrollment} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-[#425349]">
                  First name
                  <input
                    className={inputClassName}
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    autoComplete="given-name"
                    placeholder="Your first name"
                    required
                  />
                </label>
                <label className="block text-sm font-medium text-[#425349]">
                  Last name
                  <input
                    className={inputClassName}
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    autoComplete="family-name"
                    placeholder="Your last name"
                    required
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-[#425349]">
                Email address
                <input
                  className={inputClassName}
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </label>

              <DepartmentSelect
                departments={departments}
                value={departmentId}
                onChange={handleDepartmentChange}
                isLoading={isLoadingOptions}
              />

              <CourseSelect
                courses={availableCourses}
                value={courseIds}
                onChange={setCourseIds}
                isLoading={isLoadingOptions}
                departmentSelected={Boolean(departmentId)}
              />

              {loadError ? (
                <p
                  role="alert"
                  className="rounded-xl bg-[#fff4e8] px-4 py-3 text-sm text-[#83551c]"
                >
                  {loadError}
                </p>
              ) : null}

              {formMessage ? (
                <p
                  role={formMessage.kind === "error" ? "alert" : "status"}
                  className={
                    formMessage.kind === "success"
                      ? "rounded-xl bg-[#eaf2e8] px-4 py-3 text-sm text-[#315b3c]"
                      : "rounded-xl bg-[#fff4e8] px-4 py-3 text-sm text-[#83551c]"
                  }
                >
                  {formMessage.text}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  isLoadingOptions ||
                  Boolean(loadError) ||
                  !departmentId ||
                  courseIds.length === 0
                }
                className="flex h-12 w-full items-center justify-center rounded-full bg-[#214c3a] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#173a2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#214c3a] disabled:cursor-not-allowed disabled:opacity-55"
              >
                {isSubmitting ? "Submitting…" : "Submit enrollment"}
              </button>
            </form>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
