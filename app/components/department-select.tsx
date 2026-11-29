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
    <label className="block text-sm font-medium text-[#425349]">
      Department
      <select
        className="mt-2 h-12 w-full rounded-xl border border-[#dfe5dc] bg-white px-4 text-sm text-[#20372d] outline-none transition focus:border-[#658269] focus:ring-4 focus:ring-[#e6ecdc]"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={isLoading}
        required
      >
        <option value="">
          {isLoading ? "Loading departments…" : "Choose a department"}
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

