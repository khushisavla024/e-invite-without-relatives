import React, { useState, useRef } from "react";

const storyEvents = [
	{
		id: 1,
		chapter: "Chapter I",
		title: "Ganesh Puja",
		time: "9:00 AM",
		detail: "Seeking the Almighty's blessings to begin this auspicious day.",
		img: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
	},
	{
		id: 2,
		chapter: "Chapter II",
		title: "Pavitra Hawan",
		time: "10:00 AM",
		detail: "Purifying the atmosphere with sacred fire and Vedic chants.",
		img: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80",
	},
	{
		id: 3,
		chapter: "Chapter III",
		title: "Mundan Sanskar",
		time: "11:15 AM",
		detail: "The traditional Chudakarana ceremony for our little prince.",
		img: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=80",
	},
	{
		id: 4,
		chapter: "Chapter IV",
		title: "Holy Dip & Snan",
		time: "12:00 PM",
		detail: "A cleansing turmeric application and holy bath.",
		img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80",
	},
	{
		id: 5,
		chapter: "Chapter V",
		title: "Preeti Bhoj",
		time: "1:00 PM",
		detail: "Join us for a festive lunch to celebrate the joy.",
		img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
	},
	{
		id: 6,
		chapter: "Epilogue",
		title: "Blessings",
		time: "Onwards",
		detail: "Your presence is the most precious gift we could ask for.",
		img: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80",
	},
];

const MundanSpiderman = () => {
	const scrollRef = useRef(null);
	const [activeIndex, setActiveIndex] = useState(0);

	// Converts vertical mouse wheel spinning into horizontal scroll
	const handleWheel = (e) => {
		if (scrollRef.current) {
			if (e.deltaY !== 0) {
				scrollRef.current.scrollLeft += e.deltaY;
			}
		}
	};

	// Track active center element across all browsers
	const handleScroll = () => {
		if (!scrollRef.current) return;
		const container = scrollRef.current;
		const centerPosition = container.scrollLeft + container.clientWidth / 2;

		const children = Array.from(container.querySelectorAll(".MundanSpiderman-card"));
		let closestIndex = 0;
		let minDistance = Infinity;

		children.forEach((child, index) => {
			const childCenter = child.offsetLeft + child.clientWidth / 2;
			const distance = Math.abs(centerPosition - childCenter);
			if (distance < minDistance) {
				minDistance = distance;
				closestIndex = index;
			}
		});

		setActiveIndex(closestIndex);
	};

	return (
		<div className="h-[100dvh] w-full overflow-hidden bg-[#fdfbf7] text-stone-800 relative flex flex-col justify-center">
			{/* Fixed Header */}
			<header className="absolute top-6 sm:top-10 left-0 w-full text-center z-20 px-4 pointer-events-none">
				<p className="font-sans text-[10px] sm:text-xs tracking-[0.3em] uppercase text-stone-500 mb-2">
					December 12, 2026
				</p>
				<h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-stone-800 tracking-wide">
					Aarav's Mundan
				</h1>
			</header>

			{/* Horizontal Scroll Area */}
			<div
				ref={scrollRef}
				onWheel={handleWheel}
				onScroll={handleScroll}
				className="flex w-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory py-10 items-center no-scrollbar scroll-smooth"
				style={{
					scrollPaddingLeft: "calc(50vw - 160px)",
					scrollPaddingRight: "calc(50vw - 160px)",
				}}>
				{/* Left Spacing Buffer */}
				<div className="shrink-0 w-[calc(50vw-160px)] sm:w-[calc(50vw-200px)]" />

				{storyEvents.map((event, index) => {
					const isActive = index === activeIndex;

					return (
						<div
							key={event.id}
							className="MundanSpiderman-card snap-center shrink-0 w-[80vw] sm:w-[50vw] lg:w-[30vw] max-w-[380px] px-3 sm:px-4">
							<div
								className={`
                  bg-white rounded-2xl p-4 sm:p-6 flex flex-col 
                  shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-stone-100
                  transition-all duration-500 ease-out
                  ${
										isActive
											? "scale-100 opacity-100 blur-none"
											: "scale-[0.85] opacity-40 blur-[1px]"
									}
                `}>
								{/* Image */}
								<div className="w-full aspect-[4/5] sm:aspect-square overflow-hidden rounded-xl mb-6 relative bg-stone-100">
									<img
										src={event.img}
										alt={event.title}
										className="w-full h-full object-cover sepia-[20%] transition-transform duration-1000 hover:scale-105"
									/>
									<div className="absolute inset-0 bg-stone-900/5 mix-blend-multiply pointer-events-none" />
								</div>

								{/* Details */}
								<div className="flex flex-col items-center text-center">
									<p className="font-sans text-[10px] sm:text-xs tracking-[0.25em] text-amber-700 uppercase mb-2">
										{event.chapter}
									</p>
									<h2 className="font-serif text-2xl sm:text-3xl text-stone-800 mb-2">
										{event.title}
									</h2>
									<p className="font-sans text-xs sm:text-sm font-medium tracking-widest text-stone-500 mb-4 pb-4 border-b border-stone-200 w-1/2 mx-auto">
										{event.time}
									</p>
									<p className="font-serif text-sm sm:text-base text-stone-600 leading-relaxed italic px-2">
										{event.detail}
									</p>
								</div>
							</div>
						</div>
					);
				})}

				{/* Right Spacing Buffer */}
				<div className="shrink-0 w-[calc(50vw-160px)] sm:w-[calc(50vw-200px)]" />
			</div>

			{/* Progress Indicator */}
			<div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 pointer-events-none opacity-60">
				<p className="font-sans text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-stone-500">
					Scroll horizontally
				</p>
				<div className="w-16 h-[2px] bg-stone-200 relative overflow-hidden rounded-full">
					<div
						className="absolute top-0 left-0 h-full bg-stone-600 transition-all duration-300"
						style={{
							width: `${((activeIndex + 1) / storyEvents.length) * 100}%`,
						}}
					/>
				</div>
			</div>
		</div>
	);
};

export default MundanSpiderman;
