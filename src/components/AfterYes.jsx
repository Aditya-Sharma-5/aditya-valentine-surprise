import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import Memories from "./Memories";
import LoveLetter from "./LoveLetter";
import FloatingHearts from "./FloatingHearts";


export default function AfterYes() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [moves, setMoves] = useState(0);
  const [tooLate, setTooLate] = useState(false);

  const MAX_MOVES = 10;

  // 🎉 Continuous heart/confetti rain
  useEffect(() => {
    const interval = setInterval(() => {
      confetti({
        particleCount: 5,
        spread: 70,
        origin: { x: Math.random(), y: -0.1 },
        colors: ["#ff4d6d", "#ff8fab", "#ffc2d1"],
      });
    }, 300);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (moves >= MAX_MOVES) setTooLate(true);
  }, [moves]);

  const moveButton = () => {
    if (tooLate) return;

    const x = Math.random() * 320 - 160;
    const y = Math.random() * 220 - 110;

    setPos({ x, y });
    setMoves((prev) => prev + 1);
  };

  return (
 <div className="relative bg-pink-100 min-h-screen p-6 text-center flex flex-col items-center overflow-hidden">
    {/* Floating Hearts Background */}
    <FloatingHearts />
      <h1 className="text-4xl font-bold text-pink-600 mb-4">
        Good choice babu 🥰
      </h1>

      <p className="text-gray-700 mb-6">
        You just unlocked unlimited hugs, kisses & cuddles 💕
      </p>

      {/* Bigger GIFs */}
      <div className="flex gap-8 mb-8 flex-wrap justify-center">
        <img
          src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
          className="w-56 md:w-64 rounded-xl"
          alt="hug"
        />
        <img
          src="https://media.giphy.com/media/l4FGpP4lxGGgK5CBW/giphy.gif"
          className="w-56 md:w-64 rounded-xl"
          alt="love"
        />
      </div>

      <p className="text-pink-500 text-xl font-semibold mb-8">
        Now you’re stuck with me forever ♾️
      </p>

      {!tooLate && (
        <div className="relative h-40 mb-10">
          <p className="mb-4 text-gray-700 font-medium">
            Wait… do you want to change your mind? 🥺
          </p>

          <button
            onMouseEnter={moveButton}
            onClick={moveButton}
            style={{
              transform: `translate(${pos.x}px, ${pos.y}px)`,
            }}
            className="bg-gray-300 text-black px-6 py-3 rounded-full transition-transform duration-200"
          >
            Actually… NO 😈
          </button>
        </div>
      )}

      {tooLate && (
        <div className="bg-white rounded-xl shadow p-6 max-w-xl mb-14 animate-fade-in">
          <h2 className="text-2xl font-bold text-pink-600 mb-4">
            TOO LATE 😌
          </h2>

          <ul className="text-left space-y-2 text-gray-700">
            <li>❌ No take-backs allowed</li>
            <li>❌ You’re legally mine now (I checked)</li>
            <li>✅ You’re stuck with ME FOREVER 😈</li>
          </ul>

          <p className="mt-4 font-semibold text-pink-500">
            Deal with it 💕
          </p>
        </div>
      )}

      <Memories />
      <LoveLetter />
    </div>
  );
}
