export default function PreferencesForm({ preferences, onChange }) {
  const { culture = true, nature = true, budget = 'medium' } = preferences || {};

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={culture}
          onChange={(e) => onChange({ ...preferences, culture: e.target.checked })}
        />
        <span>Culture</span>
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={nature}
          onChange={(e) => onChange({ ...preferences, nature: e.target.checked })}
        />
        <span>Nature</span>
      </label>
      <div>
        <label className="block text-sm font-medium mb-1">Budget</label>
        <select
          className="w-full rounded border border-gray-300 bg-white p-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={budget}
          onChange={(e) => onChange({ ...preferences, budget: e.target.value })}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
    </div>
  );
}


