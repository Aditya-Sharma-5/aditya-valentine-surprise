import { useRef, useState } from "react";
import confetti from "canvas-confetti";
import song from "../assets/ishq-wala-love.mp3";
import AfterYes from "./AfterYes";
import FloatingHearts from "./FloatingHearts";

const noTexts = [
  "NO 😒",
  "Are you sure? 🥺",
  "Really sure? 😳",
  "Are you positive? 😭",
  "Pookie please… 🧸❤️",
  "Just think about it 🥹",
  "If you say No, I will be very sad 😔",
];

export default function Valentine() {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);

  const audioRef = useRef(null);

  const yesScale = 1 + noCount * 0.4;

  // 🔑 START MUSIC ON FIRST CLICK ANYWHERE
  const startMusic = () => {
    if (!musicStarted && audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.loop = true;
      audioRef.current.play().catch(() => {});
      setMusicStarted(true);
    }
  };

  const handleNoClick = () => {
    setNoCount((prev) => Math.min(prev + 1, noTexts.length - 1));
  };

  const handleYes = () => {
    confetti({
      particleCount: 250,
      spread: 120,
      origin: { y: 0.6 },
    });

    setTimeout(() => setAccepted(true), 900);
  };

  if (accepted) return <AfterYes />;

  return (
    <div
    onClick={startMusic}
    className="relative min-h-screen bg-pink-50 flex flex-col items-center justify-center p-4 text-center overflow-hidden"
  >
    {/* Floating Hearts Background */}
    <FloatingHearts />

      {/* Background Music */}
      <audio ref={audioRef} src={song} />

      {/* Teddy GIF */}
      {noCount >= 6 && (
        <img
          src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
          className="w-56 md:w-72 mb-6 animate-bounce"
          alt="teddy"
        />
      )}

      <h1 className="text-2xl md:text-4xl font-bold text-pink-600 mb-8">
        Will you be my Valentine? 💖
      </h1>

      <div className="flex flex-col md:flex-row gap-6 items-center">
        {/* YES */}
        <button
          onClick={handleYes}
          style={{ transform: `scale(${yesScale})` }}
          className="bg-pink-500 hover:bg-pink-600 text-white font-bold px-8 py-4 rounded-full transition-all duration-300"
        >
          YES 💕
        </button>

        {/* NO */}
        {noCount < noTexts.length - 1 && (
          <button
            onClick={handleNoClick}
            className="bg-gray-300 hover:bg-gray-400 text-black px-6 py-3 rounded-full transition-all duration-200"
          >
            {noTexts[noCount]}
          </button>
        )}
      </div>
    </div>
  );
}
