export default function FloatingHearts() {
  const hearts = Array.from({ length: 20 });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((_, i) => (
        <span
          key={i}
          className="absolute bottom-0 text-pink-400 opacity-70 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${12 + Math.random() * 18}px`,
            animationDuration: `${6 + Math.random() * 6}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}
