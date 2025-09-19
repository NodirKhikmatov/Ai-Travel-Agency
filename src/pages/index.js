import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { useCities } from '../hooks/useCities';
import CitySelect from '../components/CitySelect';
import PreferencesForm from '../components/PreferencesForm';

export default function HomePage() {
  const router = useRouter();
  const { data: cities, isLoading, isError } = useCities();
  const [cityId, setCityId] = useState('');
  const [preferences, setPreferences] = useState({ culture: true, nature: true, budget: 'medium' });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('lastPreferences');
      if (raw) setPreferences(JSON.parse(raw));
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('lastPreferences', JSON.stringify(preferences));
    } catch (err) {
      console.error(err);
    }
  }, [preferences]);

  const onGenerate = () => {
    if (!cityId) return;
    const params = new URLSearchParams({
      culture: String(preferences.culture),
      nature: String(preferences.nature),
      budget: preferences.budget,
    });
    router.push(`/itinerary/${cityId}?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">AI Travel Companion</h1>
        <p className="text-gray-600 mb-6">Plan smarter trips with AI-curated itineraries.</p>

        <div className="space-y-4 bg-white rounded-lg shadow p-4">
          {isLoading && <div>Loading cities…</div>}
          {isError && <div className="text-red-600">Failed to load cities.</div>}
          <CitySelect cities={cities} value={cityId} onChange={setCityId} disabled={isLoading} />
          <PreferencesForm preferences={preferences} onChange={setPreferences} />
          <button
            onClick={onGenerate}
            disabled={!cityId}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            Generate Itinerary
          </button>
        </div>
      </div>
    </div>
  );
}


