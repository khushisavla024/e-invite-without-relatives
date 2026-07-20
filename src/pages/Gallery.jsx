import React, { useEffect, useRef, useState } from "react";

const galleryItems = [
	{
		id: 1,
		src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
		tagline: "Roka & Engagement",
		detail: "Oct 12, 2026 • The Beginning of Our Forever",
	},
	{
		id: 2,
		src: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80",
		tagline: "Ganesh Puja",
		detail: "Dec 12, 2026 • 10:00 AM • Invoking Divine Blessings",
	},
	{
		id: 3,
		src: "https://images.unsplash.com/photo-1598128558393-70ff21433be0?auto=format&fit=crop&w=800&q=80",
		tagline: "Mehendi Ceremony",
		detail: "Dec 13, 2026 • 2:00 PM • Colors of Love & Henna",
	},
	{
		id: 4,
		src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80",
		tagline: "Haldi & Vatna",
		detail: "Dec 14, 2026 • 10:00 AM • Golden Glow & Celebrations",
	},
	{
		id: 5,
		src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
		tagline: "Sangeet Night",
		detail: "Dec 14, 2026 • 7:00 PM • Music, Beats & Dance",
	},
	{
		id: 6,
		src: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=80",
		tagline: "Baraat & Swagat",
		detail: "Dec 15, 2026 • 5:00 PM • The Grand Arrival",
	},
	{
		id: 7,
		src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
		tagline: "Sacred Pheras",
		detail: "Dec 15, 2026 • 8:00 PM • Seven Vows for Seven Lives",
	},
	{
		id: 8,
		src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
		tagline: "Grand Reception",
		detail: "Dec 16, 2026 • 7:30 PM • An Evening of Elegance",
	},
	{
		id: 9,
		src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80",
		tagline: "Join Us in Our Joy",
		detail: "Your presence & blessings are our greatest gifts!",
	},
];

const Gallery = () => {
	const containerRef = useRef(null);
	const [scrollProgress, setScrollProgress] = useState(0);

	useEffect(() => {
		const handleScroll = () => {
			if (!containerRef.current) return;

			const element = containerRef.current;
			const rect = element.getBoundingClientRect();
			const totalScrollableHeight = element.clientHeight - window.innerHeight;

			if (totalScrollableHeight <= 0) return;

			const currentScroll = -rect.top;
			const progress = Math.min(
				Math.max(currentScroll / totalScrollableHeight, 0),
				1,
			);

			setScrollProgress(progress);
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();

		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const activeIndex = Math.min(
		Math.floor(scrollProgress * galleryItems.length),
		galleryItems.length - 1,
	);

	return (
		<div
			ref={containerRef}
			className="relative bg-gradient-to-b from-amber-50 via-rose-50 to-amber-50 text-slate-800"
			style={{ height: `${galleryItems.length * 60}vh` }}>
			{/* Sticky Viewport Area */}
			<div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-between py-4 sm:py-8 px-4">
				{/* Header Title */}
				<header className="text-center z-10 pt-2 max-w-xl mx-auto">
					<p className="uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[10px] sm:text-xs font-semibold text-amber-800">
						Together With Their Families
					</p>
					<h1 className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-serif text-slate-900 mt-1">
						Ananya & Rohan
					</h1>
					<p className="text-[11px] sm:text-sm text-slate-600 italic mt-0.5 sm:mt-1">
						Invite you to celebrate their wedding ceremonies
					</p>
				</header>

				{/* Center Photo Stack Frame Container */}
				<div className="relative w-full max-w-[280px] xs:max-w-xs sm:max-w-md md:max-w-lg h-56 xs:h-64 sm:h-80 md:h-96 flex items-center justify-center my-auto">
					{galleryItems.map((item, index) => {
						const isBaseCard = index === 0;
						const total = galleryItems.length;
						const isLeft = index % 2 === 0;

						let currentX = 0;
						let currentRotate = 0;
						let opacity = 1;

						if (!isBaseCard) {
							const step = 1 / (total - 1);
							const start = (index - 1) * (step * 0.7);
							const end = Math.min(start + step * 1.4, 1);

							let cardProgress = 0;
							if (scrollProgress >= end) {
								cardProgress = 1;
							} else if (scrollProgress > start) {
								cardProgress = (scrollProgress - start) / (end - start);
							}

							// Reduced viewport offset percentage to prevent offscreen overflow clipping on narrow mobile screens
							const initialX = isLeft ? -60 : 60;
							currentX = (1 - cardProgress) * initialX;

							const initialRotate = isLeft ? -15 : 15;
							const finalRotate = ((index % 5) - 2) * 2;
							currentRotate =
								initialRotate + (finalRotate - initialRotate) * cardProgress;

							opacity = Math.min(cardProgress * 3, 1);
						}

						return (
							<div
								key={item.id}
								style={{
									transform: `translate(-50%, -50%) translate(${currentX}vw, 0px) rotate(${currentRotate}deg)`,
									opacity: opacity,
									zIndex: index + 1,
									transition: isBaseCard ? "none" : "transform 0.05s ease-out",
								}}
								className="absolute top-1/2 left-1/2 w-48 h-48 xs:w-56 xs:h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 p-2 sm:p-3 bg-white rounded-xl shadow-2xl border border-amber-100 flex flex-col items-center pointer-events-none ring-1 ring-black/5">
								{/* Square Frame with Polaroid Styling */}
								<div className="w-full h-full overflow-hidden rounded-lg bg-slate-100 relative">
									<img
										src={item.src}
										alt={item.tagline}
										className="w-full h-full object-cover"
									/>
								</div>
							</div>
						);
					})}
				</div>

				{/* Dynamic Ceremony Details (Updates on scroll) */}
				<div className="text-center max-w-xs sm:max-w-md md:max-w-lg z-10 pb-2 sm:pb-4 min-h-[4rem] sm:min-h-[5rem] flex flex-col justify-center">
					<h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-slate-900 font-medium transition-all duration-300">
						{galleryItems[activeIndex]?.tagline}
					</h2>
					<p className="text-xs sm:text-base md:text-lg text-slate-600 mt-1 font-light transition-all duration-300">
						{galleryItems[activeIndex]?.detail}
					</p>
				</div>
			</div>
		</div>
	);
};

export default Gallery;
