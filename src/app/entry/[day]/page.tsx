"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function EntryPage() {
  const params = useParams();
  const dayNumber = Number(params.day);

  const [mood, setMood] = useState(0);
const handleSave = async () => {
    if (Number.isNaN(dayNumber)) {
      alert("Invalid day in URL.");
      return;
    }

    const { error } = await supabase
      .from("entries")
      .insert([
        {
          day: dayNumber,
          mood,
          smile_answer: smileAnswer,
          challenge_answer: challengeAnswer,
          growth_answer: growthAnswer,
        },
      ]);

    if (error) {
      console.error(error);
      alert(JSON.stringify(error));
      return;
    }

    alert(`Petal for Day ${dayNumber} saved! 🌸`);
  };
  const [smileAnswer, setSmileAnswer] = useState("");
  const [challengeAnswer, setChallengeAnswer] = useState("");
  const [growthAnswer, setGrowthAnswer] = useState("");

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-4xl font-bold text-pink-600 mb-6">
        Today&apos;s Petal 🌸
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

            <button onClick={() => setMood(1)}>😔</button>
            <button onClick={() => setMood(2)}>😕</button>
            <button onClick={() => setMood(3)}>😐</button>
            <button onClick={() => setMood(4)}>🙂</button>
            <button onClick={() => setMood(5)}>😄</button>

          </div>

          <p className="mt-2">
            Selected mood: {mood}
          </p>
        </div>

        <div>
          <p className="font-semibold">
            What made you smile today?
          </p>

          <textarea
            value={smileAnswer}
            onChange={(e) =>
              setSmileAnswer(e.target.value)
            }
            className="w-full border rounded-lg p-3 mt-2"
            rows={3}
          />
        </div>

        <div>
          <p className="font-semibold">
            What challenged you today?
          </p>

          <textarea
            value={challengeAnswer}
            onChange={(e) =>
              setChallengeAnswer(e.target.value)
            }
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
            value={growthAnswer}
            onChange={(e) =>
              setGrowthAnswer(e.target.value)
            }
            className="w-full border rounded-lg p-3 mt-2"
            rows={4}
          />
        </div>

        <button
        onClick={handleSave}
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
