import Link from "next/link";

export default function CalendarPage() {
  const days = Array.from(
    { length: 30 },
    (_, i) => i + 1
  );

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-4xl font-bold text-pink-600 mb-8">
        🌸 Petal Calendar
      </h1>

      <div className="grid grid-cols-7 gap-3">
        {days.map((day) => (
          <Link
            href={`/entry/${day}`}
            key={day}
          >
            <div
              className="
                h-20
                rounded-xl
                bg-white
                border
                border-pink-200
                flex
                items-center
                justify-center
                cursor-pointer
                hover:bg-pink-100
              "
            >
              <div className="text-center">
                <p className="font-semibold">
                  {day}
                </p>

                <p className="text-pink-500">
                  +
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}