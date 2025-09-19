export default function ItineraryDay({ day }) {
  return (
    <div className="rounded-lg border border-gray-200 p-4 bg-white/80">
      <h3 className="text-lg font-semibold mb-2">Day {day.dayNumber}</h3>
      <ul className="list-disc pl-5 space-y-1">
        {day.activities?.map((a, idx) => (
          <li key={idx} className="text-gray-800">
            {a.time ? `${a.time} - ` : ''}{a.name}
          </li>
        ))}
      </ul>
      {day.hotel && (
        <div className="mt-3 text-sm">
          <div className="font-medium">Hotel</div>
          <div>{day.hotel.name}</div>
          {day.hotel.bookingUrl && (
            <a
              href={day.hotel.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              Book now
            </a>
          )}
        </div>
      )}
    </div>
  );
}


