import { useState } from "react";

export default function LoveLetter() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-20 text-center">
      <h2 className="text-3xl font-bold text-pink-600 mb-4">
        A Secret Note For You 💌
      </h2>

      {!open ? (
        <div
          onClick={() => setOpen(true)}
          className="mx-auto w-40 h-28 bg-pink-400 rounded-lg cursor-pointer hover:scale-105 transition-transform"
        >
          <p className="text-white font-semibold pt-10">
            Click to open ✨
          </p>
        </div>
      ) : (
        <div className="bg-white max-w-xl mx-auto p-6 rounded-xl shadow animate-fade-in">
          <p className="text-gray-700 leading-relaxed">
            Hey you ❤️ <br /><br />
            I’m really bad at expressing things,  
            but I hope you know this —
            you make my days brighter just by being you.  
            Distance is just a number,  
            but what I feel is constant.  
            <br /><br />
            I don’t need perfect moments,  
            I just need you in them.  
            <br /><br />
            Always yours 💕
          </p>
        </div>
      )}
    </div>
  );
}
