import Image from "next/image";
import menu from "../public/menu.jpeg";

// const menu = [
// 	{
// 		category: "Veggie Delights",
// 		items: [
// 			{
// 				name: "Garden Bliss (2 Veggie Topping)",
// 				price: 89,
// 				image:
// 					"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
// 			},
// 			{
// 				name: "Cheesy Veggie Carnival",
// 				price: 99,
// 				image:
// 					"https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=400&q=80",
// 			},
// 			{
// 				name: "New York Classic",
// 				price: 99,
// 				image:
// 					"https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
// 			},
// 			{
// 				name: "Mushroom Cheese Magic",
// 				price: 119,
// 				image:
// 					"https://images.unsplash.com/photo-1523987355523-c7b5b0723c6a?auto=format&fit=crop&w=400&q=80",
// 			},
// 			{
// 				name: "Royal Paneer",
// 				price: 129,
// 				image:
// 					"https://images.unsplash.com/photo-1601924579440-6f2c7c2b1a23?auto=format&fit=crop&w=400&q=80",
// 			},
// 			{
// 				name: "Fire Peri- Peri Paneer",
// 				price: 129,
// 				image:
// 					"https://images.unsplash.com/photo-1464306076886-debede14b9c6?auto=format&fit=crop&w=400&q=80",
// 			},
// 			{
// 				name: "Veggie Overloaded",
// 				price: 139,
// 				image:
// 					"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80",
// 			},
// 		],
// 	},
// 	{
// 		category: "Non-Veg Cravings (9-inch)",
// 		items: [
// 			{
// 				name: "Chicken Tikka Supreme",
// 				price: 139,
// 				image:
// 					"https://images.unsplash.com/photo-1603079841972-6a7b1b1b1b1b?auto=format&fit=crop&w=400&q=80",
// 			},
// 			{
// 				name: "Chicken Peri- Peri Inferno",
// 				price: 149,
// 				image:
// 					"https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80",
// 			},
// 			{
// 				name: "Chicken Garden Bliss",
// 				price: 149,
// 				image:
// 					"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80",
// 			},
// 			{
// 				name: "Chicken Fiery 65",
// 				price: 139,
// 				image:
// 					"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80",
// 			},
// 		],
// 	},
// 	{
// 		category: "Add-on",
// 		items: [
// 			{
// 				name: "Extra cheese",
// 				price: 30,
// 				image:
// 					"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80",
// 			},
// 			{
// 				name: "Extra Chicken/Paneer Toppings",
// 				price: 30,
// 				image:
// 					"https://images.unsplash.com/photo-1601924579440-6f2c7c2b1a23?auto=format&fit=crop&w=400&q=80",
// 			},
// 		],
// 	},
// ];

export default function Home() {
	return (
		<main className="min-h-screen bg-white text-[#3c1c1c] flex flex-col items-center py-8 px-2 sm:px-4">
			{/* <h1 className="text-4xl font-extrabold mb-2 text-center tracking-wide text-yellow-700 drop-shadow">
				ITALIAN OVEN
			</h1>
			<p className="text-lg text-center mb-8 text-[#442020]">
				Hot, fresh and cheesy - just the way you love it!
			</p>
			<div className="w-full max-w-2xl space-y-10">
				<div className="space-y-10">
					{menu.map((section) => (
						<div key={section.category}>
							<h2 className="text-2xl font-bold mb-4 text-yellow-600 border-b pb-1">
								{section.category}
							</h2>
							<ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								{section.items.map((item) => (
									<li
										key={item.name}
										className="bg-yellow-50 rounded-xl shadow flex flex-col items-center p-4"
									>
										<img
											src={item.image}
											alt={item.name}
											className="rounded-full mb-2 border-2 border-yellow-300 object-cover"
											style={{ width: "90px", height: "90px" }}
										/>
										<span className="font-semibold text-lg text-[#3c1c1c] text-center mb-1">
											{item.name}
										</span>
										<span className="font-bold text-yellow-500 text-xl">
											₹{item.price}
										</span>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
			<div className="mt-10 text-center">
				<a
					href="tel:9417718838"
					className="inline-block bg-yellow-500 text-white font-bold px-8 py-3 rounded-full text-xl shadow hover:bg-yellow-400 transition"
				>
					Call to Order: 9417718838
				</a>
			</div> */}
			<img
											src="/menu.jpeg"
											alt="Menu"
											className="object-cover"
											
										/>
										<div className="mt-10 text-center">
				<a
					href="tel:9417718838"
					className="inline-block bg-yellow-500 text-white font-bold px-8 py-3 rounded-full text-xl shadow hover:bg-yellow-400 transition"
				>
					Call to Order: 9417718838
				</a>
			</div> 
		</main>
	);
}
