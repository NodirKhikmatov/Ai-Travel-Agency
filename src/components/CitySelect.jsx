export default function CitySelect({ cities, value, onChange, disabled }) {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium mb-1">Select city</label>
      <select
        className="w-full rounded border border-gray-300 bg-white p-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        <option value="" disabled>
          Choose a city
        </option>
        {cities?.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}


