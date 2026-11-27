type CourseSelectProps = {
  courses: Array<{ id: string; name: string; code?: string }>;
  value: string[];
  onChange: (value: string[]) => void;
  isLoading: boolean;
};

export function CourseSelect({
  courses,
  value,
  onChange,
  isLoading,
}: CourseSelectProps) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-slate-700">Courses</legend>
      <select
        multiple
        size={Math.min(Math.max(courses.length + 1, 3), 6)}
        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
        value={value}
        onChange={(event) =>
          onChange(
            Array.from(event.currentTarget.selectedOptions, (option) => option.value),
          )
        }
        disabled={isLoading}
        required
      >
        <option value="" disabled>
          {isLoading
            ? "Loading courses…"
            : courses.length === 0
              ? "No courses available"
              : "Select one or more courses"}
        </option>
        {courses.map((course) => (
          <option key={course.id} value={course.id}>
            {course.code ? `${course.name} (${course.code})` : course.name}
          </option>
        ))}
      </select>
      <p className="mt-2 text-xs text-slate-500">
        Hold Ctrl (Windows) or Command (Mac) to select multiple courses.
      </p>
    </fieldset>
  );
}

