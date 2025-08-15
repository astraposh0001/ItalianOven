"use client";
import { useState, useEffect } from "react";

const rewards = [
	{ label: "Free Pizza", probability: 1 },
	{ label: "10% Off", probability: 40 },
	{ label: "20% Off", probability: 29 },
	{ label: "Flat ₹50 Off", probability: 27 },
	{ label: "Free French Fries", probability: 3 },
];

function getRandomReward() {
	let weighted = [];
	rewards.forEach((reward, idx) => {
		for (let i = 0; i < reward.probability; i++) {
			weighted.push(idx);
		}
	});
	const randomIdx = weighted[Math.floor(Math.random() * weighted.length)];
	return rewards[randomIdx];
}

const TERMS = [
	"The person must be physically present at the shop while spinning the wheel to be eligible for any offer.",
	"One person can avail the offer only once.",
	"10% Off and 20% Off can be applied to any food item.",
	"To avail Flat ₹50 Off, the purchase must be ₹200 or more.",
	"Free offers (Free Pizza or Free French Fries) can be availed on any purchase amount.",
];

export default function SpinWheel() {
	const [spinning, setSpinning] = useState(false);
	const [result, setResult] = useState(null);
	const [angle, setAngle] = useState(0);
	const [agreed, setAgreed] = useState(false);
	const [alreadyPlayed, setAlreadyPlayed] = useState(false);

	useEffect(() => {
		if (typeof window !== "undefined") {
			const played = localStorage.getItem("spin_played") === "1";
			setAlreadyPlayed(played);
			const lastResult = localStorage.getItem("spin_result");
			if (played && lastResult) {
				setResult(lastResult);
			}
		}
	}, []);

	const handleSpin = () => {
		if (spinning || !agreed || alreadyPlayed) return;
		setSpinning(true);
		setResult(null);
		const reward = getRandomReward();
		const idx = rewards.findIndex((r) => r.label === reward.label);
		const segAngle = 360 / rewards.length;
		const spins = 5;
		const finalAngle = 360 * spins + (360 - idx * segAngle - segAngle / 2);
		setAngle(finalAngle);
		setTimeout(() => {
			setResult(reward.label);
			setSpinning(false);
			if (typeof window !== "undefined") {
				localStorage.setItem("spin_played", "1");
				localStorage.setItem("spin_result", reward.label);
				setAlreadyPlayed(true);
			}
		}, 3500);
	};

	return (
		<div className="flex flex-col items-center justify-center min-h-screen bg-yellow-50 py-8 px-2">
			<h1 className="text-3xl font-bold mb-4 text-yellow-700">Spin to Win!</h1>
			<div className="w-full max-w-md bg-white rounded-xl shadow-lg p-4 mb-6">
				<h2 className="text-lg font-semibold mb-2 text-yellow-700">
					Terms & Conditions
				</h2>
				<ul className="list-disc pl-5 text-sm text-[#3c1c1c] space-y-1">
					{TERMS.map((t, i) => (
						<li key={i}>{t}</li>
					))}
				</ul>
				<div className="mt-4 flex items-center">
					<input
						id="agree"
						type="checkbox"
						checked={agreed}
						onChange={(e) => setAgreed(e.target.checked)}
						disabled={alreadyPlayed}
						className="w-5 h-5 mr-2 accent-yellow-500"
					/>
					<label
						htmlFor="agree"
						className="text-sm select-none"
					>
						I agree to the Terms & Conditions
					</label>
				</div>
			</div>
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
						transform: `rotate(${angle}deg)`,
					}}
				></div>
				<div className="absolute left-1/2 top-0 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-16 border-l-transparent border-r-transparent border-b-yellow-700" />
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
										transform: `rotate(${rotate}deg) translateY(-110px) rotate(${-rotate}deg)`,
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
				disabled={!agreed || spinning || alreadyPlayed}
				className="bg-yellow-500 text-white font-bold px-8 py-3 rounded-full text-xl shadow hover:bg-yellow-400 transition mb-6 disabled:opacity-60"
			>
				{alreadyPlayed
					? "You have already played the game"
					: spinning
					? "Spinning..."
					: "Spin Wheel"}
			</button>
			{result && (
				<div className="text-2xl font-bold text-green-700 mt-4">
					You won: {result}!
				</div>
			)}
		</div>
	);
}
