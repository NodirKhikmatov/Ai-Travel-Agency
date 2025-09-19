import { useRouter } from 'next/router';
import { useMemo } from 'react';
import { useItinerary } from '../../hooks/useItinerary';
import ItineraryDay from '../../components/ItineraryDay';
import MapView from '../../components/MapView';

export default function ItineraryPage() {
  const router = useRouter();
  const { id } = router.query;

  const preferences = useMemo(() => {
    const q = router.query || {};
    return {
      culture: q.culture === 'true',
      nature: q.nature === 'true',
      budget: typeof q.budget === 'string' ? q.budget : 'medium',
    };
  }, [router.query]);

  const { data, isLoading, isError, refetch, isFetching } = useItinerary({ cityId: id, preferences });

  const points = useMemo(() => {
    if (!data?.days) return [];
    const list = [];
    data.days.forEach((d) => {
      d.activities?.forEach((a) => {
        if (a.lat && a.lng) list.push({ lat: a.lat, lng: a.lng, name: a.name });
      });
    });
    return list;
  }, [data]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <button onClick={() => router.push('/')} className="text-blue-600 underline">Back</button>
        <h1 className="text-2xl font-bold mt-2 mb-4">Your Itinerary</h1>
        {isLoading && <div>Generating itinerary…</div>}
        {isError && (
          <div className="text-red-600 flex items-center gap-2">
            Failed to load itinerary.
            <button onClick={() => refetch()} className="underline">Retry</button>
          </div>
        )}
        {data && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                {data.days?.map((day) => (
                  <ItineraryDay key={day.dayNumber} day={day} />
                ))}
              </div>
              <div className="lg:col-span-1">
                <MapView points={points} />
              </div>
            </div>
            <div className="text-sm text-gray-600">{isFetching ? 'Refreshing…' : ''}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  return { props: {} };
}


