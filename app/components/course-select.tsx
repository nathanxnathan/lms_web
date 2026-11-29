type CourseSelectProps = {
  courses: Array<{ id: string; name: string; code?: string }>;
  value: string[];
  onChange: (value: string[]) => void;
  isLoading: boolean;
  departmentSelected: boolean;
};

export function CourseSelect({
  courses,
  value,
  onChange,
  isLoading,
  departmentSelected,
}: CourseSelectProps) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-[#425349]">Courses</legend>
      <select
        multiple
        size={Math.min(Math.max(courses.length + 1, 3), 6)}
        className="mt-2 w-full rounded-xl border border-[#dfe5dc] bg-white px-3 py-2 text-sm text-[#20372d] outline-none transition focus:border-[#658269] focus:ring-4 focus:ring-[#e6ecdc]"
        value={value}
        onChange={(event) =>
          onChange(
            Array.from(event.currentTarget.selectedOptions, (option) => option.value),
          )
        }
        disabled={isLoading || !departmentSelected || courses.length === 0}
        required
      >
        <option value="" disabled>
          {isLoading
            ? "Loading courses…"
            : !departmentSelected
              ? "Choose a department first"
              : courses.length === 0
                ? "No courses available for this department"
                : "Select one or more courses"}
        </option>
        {courses.map((course) => (
          <option key={course.id} value={course.id}>
            {course.code ? `${course.name} (${course.code})` : course.name}
          </option>
        ))}
      </select>
      <p className="mt-2 text-xs text-[#77847a]">
        Hold Ctrl (Windows) or Command (Mac) to select multiple courses.
      </p>
    </fieldset>
  );
}

