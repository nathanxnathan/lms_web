type DepartmentSelectProps = {
  departments: Array<{ id: string; name: string }>;
  value: string;
  onChange: (value: string) => void;
  isLoading: boolean;
};

export function DepartmentSelect({
  departments,
  value,
  onChange,
  isLoading,
}: DepartmentSelectProps) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      Department
      <select
        className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={isLoading}
        required
      >
        <option value="">
          {isLoading ? "Loading departments…" : "Select a department"}
        </option>
        {departments.map((department) => (
          <option key={department.id} value={department.id}>
            {department.name}
          </option>
        ))}
      </select>
    </label>
  );
}

