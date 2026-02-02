export default function Memories() {
  return (
    <div className="mt-16">
      <h2 className="text-3xl font-bold text-pink-600 mb-8">
        Our Favorite Memories 📸
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Replace src with your images */}
        {[
          "memory1.jpg",
          "memory2.jpg",
          "memory3.jpg",
          "memory4.jpg",
        ].map((img, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow hover:scale-105 transition-transform"
          >
            <img
              src={img}
              alt="memory"
              className="rounded-t-xl w-full h-56 object-cover"
            />
            <p className="p-4 text-gray-600">
              Just you being you — my favorite version of perfect 💖
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
