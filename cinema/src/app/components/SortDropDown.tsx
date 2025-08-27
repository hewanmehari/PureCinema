type Props = {
  value: string;
  onChange: (val: string) => void;
  options: { label: string; value: string }[];
  label?: string;
};

export default function SortDropdown({ value, onChange, options, label }: Props) {
  return (
    <div className="flex items-center gap-2 mb-3 text-white">
      {label && <span className="font-medium">{label}</span>}
      <select
        className="bg-[#222] text-white rounded px-3 py-1 border-none focus:ring-2 focus:ring-[#e50914] outline-none"
        value={value}
        onChange={e => onChange(e.target.value)}
      >
        {options.map(opt => (
          <option value={opt.value} key={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}