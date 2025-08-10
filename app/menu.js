import Image from 'next/image';

const menu = [
	{
		category: 'Veggie Delights',
		image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
		items: [
			{ name: 'Garden Bliss (2 Veggie Topping)', price: 89, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80' },
			{ name: 'Cheesy Veggie Carnival', price: 99, image: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=400&q=80' },
			{ name: 'New York Classic', price: 99, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80' },
			{ name: 'Mushroom Cheese Magic', price: 119, image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0723c6a?auto=format&fit=crop&w=400&q=80' },
			{ name: 'Royal Paneer', price: 129, image: 'https://images.unsplash.com/photo-1601924579440-6f2c7c2b1a23?auto=format&fit=crop&w=400&q=80' },
			{ name: 'Fire Peri- Peri Paneer', price: 129, image: 'https://images.unsplash.com/photo-1464306076886-debede14b9c6?auto=format&fit=crop&w=400&q=80' },
			{ name: 'Veggie Overloaded', price: 139, image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80' },
		],
	},
	{
		category: 'Non-Veg Cravings (9-inch)',
		image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80',
		items: [
			{ name: 'Chicken Tikka Supreme', price: 139, image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80' },
			{ name: 'Chicken Peri- Peri Inferno', price: 149, image: 'https://images.unsplash.com/photo-1603079841972-6a7b1b1b1b1b?auto=format&fit=crop&w=400&q=80' },
			{ name: 'Chicken Garden Bliss', price: 149, image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80' },
			{ name: 'Chicken Fiery 65', price: 139, image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80' },
		],
	},
	{
		category: 'Add-on',
		image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80',
		items: [
			{ name: 'Extra cheese', price: 30, image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80' },
			{ name: 'Extra Chicken/Paneer Toppings', price: 30, image: 'https://images.unsplash.com/photo-1601924579440-6f2c7c2b1a23?auto=format&fit=crop&w=400&q=80' },
		],
	},
];

export default function MenuPage() {
	return (
		<main className="min-h-screen bg-gradient-to-br from-white to-yellow-100 text-[#3c1c1c]">
			<div className="max-w-3xl mx-auto py-8 px-2 sm:px-4">
				<h1 className="text-4xl font-extrabold mb-2 text-center tracking-wide text-yellow-700 drop-shadow">
					ITALIAN OVEN
				</h1>
				<p className="text-lg text-center mb-8 text-[#442020]">
					Hot, fresh and cheesy - just the way you love it!
				</p>
				<div className="space-y-10">
					{menu.map((section) => (
						<div key={section.category}>
							<div className="flex items-center gap-3 mb-4">
								<Image
									src={section.image}
									alt={section.category}
									width={48}
									height={48}
									className="rounded-full border-2 border-yellow-400"
								/>
								<h2 className="text-2xl font-bold text-yellow-600">
									{section.category}
								</h2>
							</div>
							<ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
								{section.items.map((item) => (
									<li
										key={item.name}
										className="bg-white rounded-xl shadow-lg flex flex-col items-center p-4 hover:scale-105 transition"
									>
										<Image
											src={item.image}
											alt={item.name}
											width={90}
											height={90}
											className="rounded-full mb-2 border-2 border-yellow-300 object-cover"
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
				<div className="mt-10 text-center">
					<a
						href="tel:53544543534"
						className="inline-block bg-yellow-500 text-white font-bold px-8 py-3 rounded-full text-xl shadow hover:bg-yellow-400 transition"
					>
						Call to Order: 53544543534
					</a>
				</div>
			</div>
			<style jsx global>{`
				body {
					background: linear-gradient(135deg, #fff 60%, #fffbe6 100%);
				}
			`}</style>
		</main>
	);
}
