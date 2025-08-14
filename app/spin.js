"use client";
import { useState } from "react";

const rewards = [
  { label: "Free Pizza", probability: 1 },
  { label: "10% Off", probability: 40 },
  { label: "20% Off", probability: 29 },
  { label: "Flat ₹50 Off", probability: 27 },
  { label: "Free French Fries", probability: 3 },
];

function getRandomReward() {
  // Build a weighted array
  let weighted = [];
  rewards.forEach((reward, idx) => {
    for (let i = 0; i < reward.probability; i++) {
      weighted.push(idx);
    }
  });
  const randomIdx = weighted[Math.floor(Math.random() * weighted.length)];
  return rewards[randomIdx];
}

export default function SpinWheel() {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [angle, setAngle] = useState(0);

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    // Pick reward
    const reward = getRandomReward();
    // Find index for angle
    const idx = rewards.findIndex(r => r.label === reward.label);
    const segAngle = 360 / rewards.length;
    // Add extra spins for effect
    const spins = 5;
    const finalAngle = 360 * spins + (360 - idx * segAngle - segAngle / 2);
    setAngle(finalAngle);
    setTimeout(() => {
      setResult(reward.label);
      setSpinning(false);
    }, 3500);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-yellow-50 py-8 px-2">
      <h1 className="text-3xl font-bold mb-4 text-yellow-700">Spin to Win!</h1>
      <div className="relative w-64 h-64 mb-8">
        <div
          className="w-full h-full rounded-full border-8 border-yellow-400 shadow-lg transition-transform duration-[3400ms]"
          style={{
            background: `conic-gradient(
              #ffe066 0% 20%,
              #ffb347 20% 40%,
              #ff6961 40% 60%,
              #b5ead7 60% 87%,
              #f7cac9 87% 100%
            )`,
            transform: `rotate(${angle}deg)`
          }}
        >
          {/* Wheel segments are colored by conic-gradient */}
        </div>
        {/* Pointer */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-16 border-l-transparent border-r-transparent border-b-yellow-700" />
        {/* Labels */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-56 h-56 flex flex-col justify-center items-center relative">
            {rewards.map((reward, i) => {
              const seg = 360 / rewards.length;
              const rotate = i * seg;
              return (
                <div
                  key={reward.label}
                  className="absolute left-1/2 top-1/2 text-xs font-bold text-[#3c1c1c]"
                  style={{
                    transform: `rotate(${rotate}deg) translateY(-110px) rotate(${-rotate}deg)`
                  }}
                >
                  {reward.label}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <button
        onClick={handleSpin}
        disabled={spinning}
        className="bg-yellow-500 text-white font-bold px-8 py-3 rounded-full text-xl shadow hover:bg-yellow-400 transition mb-6 disabled:opacity-60"
      >
        {spinning ? "Spinning..." : "Spin Wheel"}
      </button>
      {result && (
        <div className="text-2xl font-bold text-green-700 mt-4">You won: {result}!</div>
      )}
    </div>
  );
}
