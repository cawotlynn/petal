export default function EntryPage() {
  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-4xl font-bold text-pink-600 mb-6">
        🌸 Today's Petal
      </h1>

      <div className="space-y-6 max-w-xl">

        <div>
          <label className="font-semibold">
            Add Photos
          </label>

          <input
            type="file"
            multiple
            className="block mt-2"
          />
        </div>

        <div>
          <p className="font-semibold mb-2">
            How are you feeling today?
          </p>

          <div className="flex gap-3 text-3xl">
            <button>😔</button>
            <button>😕</button>
            <button>😐</button>
            <button>🙂</button>
            <button>😄</button>
          </div>
        </div>

        <div>
          <p className="font-semibold">
            What made you smile today?
          </p>

          <textarea
            className="w-full border rounded-lg p-3 mt-2"
            rows={3}
          />
        </div>

        <div>
          <p className="font-semibold">
            What challenged you today?
          </p>

          <textarea
            className="w-full border rounded-lg p-3 mt-2"
            rows={3}
          />
        </div>

        <div>
          <p className="font-semibold">
            What did you do today that brought you
            one step closer to who you want to become?
          </p>

          <textarea
            className="w-full border rounded-lg p-3 mt-2"
            rows={4}
          />
        </div>

        <button
          className="
          bg-pink-500
          text-white
          px-6
          py-3
          rounded-lg
          hover:bg-pink-600
          "
        >
          Save My Petal 🌸
        </button>

      </div>
    </main>
  );
}