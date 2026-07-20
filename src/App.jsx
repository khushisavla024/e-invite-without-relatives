import { motion as Motion } from "framer-motion";
import { MessageCircleHeart, Volume2, VolumeX } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

// --- Integrated English Wedding JSON Data ---
const englishData = {
	invitation_details: {
		invitation_type: "Wedding Invitation",
		language: "English",
		spiritual_invocations: [
			"Love is patient, love is kind.",
			"Two lives, two hearts, joined together in friendship.",
			"Forever in love, united in faith.",
		],
		inspirational_quote:
			"Once in a while, right in the middle of an ordinary life, love gives us a fairytale.",
	},
	couple: {
		bride: {
			name: "Emily",
			family_details: {
				parents: "Mrs. Sarah and Mr. Robert Bennett",
				paternal_grandmother: "Late Mrs. Eleanor Bennett",
				native_village: "Hometown Bristol",
			},
		},
		groom: {
			name: "Oliver",
			family_details: {
				parents: "Mrs. Jennifer and Mr. David Harrison",
				paternal_grandparents: "Late Mrs. Margaret and Mr. Arthur Harrison",
				native_village: "Hometown Oxford",
			},
		},
	},
	event_details: {
		date: "Saturday, 12.09.2026",
		hindu_calendar_date: "Autumn Season, September 2026",
		schedule: [
			{
				event: "Welcome Drinks & Guest Arrival",
				time: "3:30 PM",
			},
			{
				event: "Wedding Ceremony",
				time: "4:30 PM",
			},
			{
				event: "Gala Dinner & Reception",
				time: "6:00 PM to 11:00 PM",
				notes: "Vegetarian and Vegan options available upon request.",
			},
		],
		venue: {
			name: "The Grand Garden Estate",
			address: "45 Meadow Lane, Sunset Valley, London - W1D 4AG",
		},
	},
	family_and_well_wishers: {
		maternal_relations_mameru: {
			village: "Hometown Cambridge",
			grandparents:
				"Maternal Grandparents Late Mrs. Clara and Late Mr. William Jenkins",
			uncles_and_aunts: [
				"Mrs. Elizabeth and Mr. Thomas Jenkins",
				"Mrs. Victoria and Mr. James Jenkins",
				"Mrs. Charlotte and Mr. Charles Jenkins",
			],
			siblings_cousins: [
				"Mrs. Chloe Smith",
				"Ms. Grace Jenkins",
				"Ms. Lily Jenkins",
				"Ms. Sophie Jenkins",
				"Master Henry Jenkins",
				"Master Leo Jenkins",
			],
		},
		darshanabhilashi_section: {
			title: "Awaiting Your Presence",
			members: [
				{
					male: "Mr. Robert Bennett",
					female: "Mrs. Sarah Bennett",
				},
				{
					male: "Mr. Michael Miller",
					female: "Mrs. Laura Miller",
				},
				{
					male: "Mr. Daniel Taylor",
					female: "Mrs. Amanda Taylor",
				},
				{
					male: "Mr. Christopher Anderson",
					female: "Mrs. Jessica Anderson",
				},
				{
					male: "Mr. Matthew Wilson",
					female: "Mrs. Hannah Wilson",
				},
				{
					male: "Mr. Andrew Thomas",
					female: "Mrs. Megan Thomas",
				},
			],
		},
		snehaadhin_well_wishers: [
			"Ms. Rebecca Bennett",
			"Ms. Mia Bennett",
			"Master Lucas Bennett",
			"Master Ethan Taylor",
			"Ms. Ava Miller",
			"Master Jack Miller",
		],
		divine_blessings_divya_ashish: [
			"Late Mary Bennett",
			"Late George Bennett",
			"Late Rose Jenkins",
			"Late Edward Jenkins",
			"Late Florence Miller",
			"Late Samuel Miller",
		],
	},
	contact_information: {
		residence: "12 Kensington Park Road, Notting Hill, London - W11 3BU",
		phone: "+44 7700 900123",
	},
};

const WEDDING_LOGO =
	"https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=400&q=80";

const slideUp = {
	hidden: { opacity: 0, y: 40, scale: 0.95 },
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: { duration: 0.6, ease: "easeOut" },
	},
};

// --- Dynamic Polaroid Photo Stack Gallery ---
const PhotoStackGallery = ({ schedule = [] }) => {
	const containerRef = useRef(null);
	const [scrollProgress, setScrollProgress] = useState(0);

	const defaultImages = [
		"https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
		"https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80",
		"https://images.unsplash.com/photo-1598128558393-70ff21433be0?auto=format&fit=crop&w=800&q=80",
		"https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80",
		"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
		"https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=80",
		"https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
		"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
		"https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
		"https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
	];

	const items = (
		schedule.length >= defaultImages.length
			? schedule
			: [
					...schedule,
					...defaultImages.slice(schedule.length).map((img, i) => ({
						event: `Special Moment #${schedule.length + i + 1}`,
						time: "Celebration",
						image: img,
					})),
				]
	).map((evt, idx) => ({
		id: idx + 1,
		src: evt.image || defaultImages[idx % defaultImages.length],
		tagline: evt.event || evt.tagline || "Wedding Celebration",
		detail: `${evt.time || ""}${evt.notes ? ` • ${evt.notes}` : ""}`,
	}));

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
		Math.floor(scrollProgress * items.length),
		items.length - 1,
	);

	return (
		<div
			ref={containerRef}
			className="relative w-full text-slate-800"
			style={{ height: `${Math.max(items.length, 4) * 55}vh` }}>
			<div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-between py-6 px-4">
				<header className="text-center z-10 pt-4 max-w-xl mx-auto">
					<p className="uppercase tracking-[0.25em] text-[10px] sm:text-xs font-semibold text-rosegold">
						Moments & Celebrations
					</p>
					<h2 className="text-2xl sm:text-4xl font-cursive text-slate-900 mt-1">
						Our Gallery
					</h2>
				</header>

				<div className="relative w-full max-w-[280px] xs:max-w-xs sm:max-w-md h-64 xs:h-72 sm:h-80 flex items-center justify-center my-auto">
					{items.map((item, index) => {
						const isBaseCard = index === 0;
						const total = items.length;
						const isLeft = index % 2 === 0;

						let currentX = 0;
						let currentRotate = 0;
						let opacity = 1;

						if (!isBaseCard) {
							const step = 1 / (total - 1 || 1);
							const start = (index - 1) * (step * 0.75);
							const end = Math.min(start + step * 1.3, 1);

							let cardProgress = 0;
							if (scrollProgress >= end) {
								cardProgress = 1;
							} else if (scrollProgress > start) {
								cardProgress = (scrollProgress - start) / (end - start);
							}

							const initialX = isLeft ? -60 : 60;
							currentX = (1 - cardProgress) * initialX;

							const initialRotate = isLeft ? -18 : 18;
							const finalRotate = ((index % 5) - 2) * 4;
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
								className="absolute top-1/2 left-1/2 w-52 h-52 xs:w-60 xs:h-60 sm:w-72 sm:h-72 p-2 sm:p-3 bg-white rounded-2xl shadow-2xl border border-white/80 flex flex-col items-center pointer-events-none ring-1 ring-black/5">
								<div className="w-full h-full overflow-hidden rounded-xl bg-slate-100 relative">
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

				<div className="text-center max-w-xs sm:max-w-md z-10 pb-6 min-h-[4rem] flex flex-col justify-center">
					<h3 className="text-lg sm:text-2xl font-serif text-slate-900 font-medium transition-all duration-300">
						{items[activeIndex]?.tagline}
					</h3>
					{items[activeIndex]?.detail && (
						<p className="text-xs sm:text-sm text-rosegold font-semibold mt-1 transition-all duration-300">
							{items[activeIndex]?.detail}
						</p>
					)}
				</div>
			</div>
		</div>
	);
};

const LiveBackground = () => {
	return (
		<div className="fixed inset-0 -z-10 overflow-hidden bg-[#FAF9F6]">
			<Motion.div
				animate={{ x: [0, 30, -20, 0], y: [0, 40, -40, 0] }}
				transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
				className="absolute -top-20 -left-20 w-[300px] h-[300px] bg-rosegold/20 rounded-full blur-2xl will-change-transform"
			/>
			<Motion.div
				animate={{ x: [0, -40, 20, 0], y: [0, 50, -20, 0] }}
				transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
				className="absolute top-1/3 -right-20 w-[250px] h-[250px] bg-[#e6c998]/30 rounded-full blur-2xl will-change-transform"
			/>
			<Motion.div
				animate={{ x: [0, 30, -30, 0], y: [0, -40, 40, 0] }}
				transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
				className="absolute -bottom-20 left-1/4 w-[300px] h-[300px] bg-blush/40 rounded-full blur-2xl will-change-transform"
			/>
			<FallingPetals />
		</div>
	);
};

const FallingPetals = () => {
	const [petals] = useState(() => {
		return Array.from({ length: 10 }).map(() => ({
			left: Math.random() * 100,
			delay: Math.random() * 8,
			duration: 8 + Math.random() * 6,
			size: 10 + Math.random() * 12,
		}));
	});

	return (
		<div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
			{petals.map((petal, i) => (
				<Motion.div
					key={i}
					initial={{
						top: "-5vh",
						left: `${petal.left}vw`,
						opacity: 0,
						rotate: 0,
					}}
					animate={{
						top: "105vh",
						left: [
							`${petal.left}vw`,
							`${petal.left + 3}vw`,
							`${petal.left - 3}vw`,
						],
						opacity: [0, 0.7, 0.7, 0],
						rotate: 360,
					}}
					transition={{
						duration: petal.duration,
						repeat: Infinity,
						delay: petal.delay,
						ease: "linear",
					}}
					className="absolute bg-rosegold/50 will-change-transform"
					style={{
						width: petal.size,
						height: petal.size,
						borderTopLeftRadius: "50%",
						borderBottomRightRadius: "50%",
						borderTopRightRadius: "5%",
						borderBottomLeftRadius: "5%",
					}}
				/>
			))}
		</div>
	);
};

function App() {
	const [isOpened, setIsOpened] = useState(false);
	const [isPlaying, setIsPlaying] = useState(true);

	const content = englishData;
	const audioRef = useRef(null);

	const invitations = content?.invitation_details || {};
	const invocations = invitations.spiritual_invocations || [];
	const quote = invitations.inspirational_quote || "";
	const bride = content?.couple?.bride || {};
	const groom = content?.couple?.groom || {};
	const event = content?.event_details || {};
	const contact = content?.contact_information || {};

	const handleOpenInvitation = () => {
		setIsOpened(true);
		if (audioRef.current) {
			audioRef.current.currentTime = 8;
			audioRef.current.volume = 0.6;
			audioRef.current
				.play()
				.catch((e) => console.log("Audio autoplay prevented", e));
			setIsPlaying(true);
		}
	};

	const toggleAudio = () => {
		if (isPlaying) audioRef.current.pause();
		else audioRef.current.play();
		setIsPlaying(!isPlaying);
	};

	// --- SCENE 1: The Initial Entry Box ---
	if (!isOpened) {
		return (
			<div className="h-dvh w-full bg-[#FAF9F6] flex flex-col items-center justify-center font-serif relative overflow-hidden p-6 text-center">
				<LiveBackground />
				<FallingPetals />
				<Motion.div
					initial={{ scale: 0.9, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					onClick={handleOpenInvitation}
					className="relative z-10 w-full max-w-sm cursor-pointer group bg-white/40 backdrop-blur-xl p-10 rounded-2xl border-2 border-white shadow-2xl">
					<div className="relative w-32 h-32 mx-auto mb-8">
						<img
							src={WEDDING_LOGO}
							alt="Logo"
							className="w-full h-full rounded-full shadow-lg border-4 border-white relative z-10 object-cover"
						/>
					</div>
					<h2 className="font-cursive text-5xl text-rosegold mb-4">
						{bride.name} & {groom.name}
					</h2>
					<p className="text-rosegold/80 tracking-widest text-xs uppercase animate-pulse font-semibold">
						Tap to Enter
					</p>
				</Motion.div>
				<audio ref={audioRef} src="/DinShagnaDaPhillauri.mp3" loop />
			</div>
		);
	}

	// --- SCENE 2: The Main Interactive Experience ---
	return (
		<div className="w-full font-serif text-gray-800 relative bg-transparent">
			<LiveBackground />
			<audio ref={audioRef} src="/DinShagnaDaPhillauri.mp3" loop autoPlay />

			{/* Floating Controls */}
			<div className="fixed z-50 top-6 left-4 right-4 flex justify-between items-center pointer-events-none">
				<button
					onClick={toggleAudio}
					className="pointer-events-auto bg-white/50 backdrop-blur-md p-3 rounded-full text-rosegold shadow-sm border border-white/40">
					{isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
				</button>
			</div>

			<a
				href={`https://wa.me/447700900123?text=Hello!%20We%20will%20be%20attending%20the%20wedding!`}
				target="_blank"
				rel="noreferrer"
				className="fixed z-50 bottom-6 right-4 bg-green-500/90 backdrop-blur-md text-white p-4 rounded-full shadow-lg flex items-center gap-2 hover:bg-green-600 transition border border-green-400/50">
				<MessageCircleHeart size={24} />
			</a>

			{/* Main Content Area */}
			<div className="w-full relative z-10">
				{/* Section 1: Hero Cover */}
				<section className="h-dvh w-full flex flex-col items-center justify-center p-6 text-center">
					<Motion.div
						variants={slideUp}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						className="max-w-sm">
						<div className="text-rosegold/80 text-xs font-medium space-y-1 mb-8">
							{invocations.map((inv, i) => (
								<p key={i}>{inv}</p>
							))}
						</div>

						<img
							src={WEDDING_LOGO}
							alt="Logo"
							className="w-32 h-32 mx-auto mb-2 rounded-full shadow-lg border-4 border-white/50 object-cover"
						/>

						<h1 className="font-cursive text-6xl md:text-7xl text-rosegold leading-tight mb-4">
							{bride.name} & {groom.name}
						</h1>

						<div className="bg-white/50 backdrop-blur-md p-3 rounded-xl border border-white/40 inline-block">
							<h3 className="text-sm font-bold text-gray-800">{event.date}</h3>
							<h4 className="text-xs text-rosegold font-semibold mt-1">
								{event.hindu_calendar_date}
							</h4>
						</div>
					</Motion.div>
				</section>

				{/* Section 2: Family Details & Quotes */}
				<section className="py-12 px-6 flex flex-col items-center justify-center">
					<Motion.div
						variants={slideUp}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						className="w-full max-w-sm space-y-4">
						{/* Bride's Family */}
						<div className="bg-white/60 backdrop-blur-xl px-6 py-4 rounded-3xl border border-white/50 shadow-xl text-center">
							<h4 className="text-rosegold mb-1 italic font-bold uppercase tracking-widest text-xs">
								Bride's Family
							</h4>
							<p className="text-gray-800 font-bold text-sm">
								{bride.family_details?.parents}
							</p>
							<p className="text-gray-600 text-[10px] mt-0.5">
								{bride.family_details?.paternal_grandmother}
							</p>
							<p className="text-rosegold text-xs font-medium mt-1">
								{bride.family_details?.native_village}
							</p>
						</div>

						{/* Groom's Family */}
						<div className="bg-white/60 backdrop-blur-xl px-6 py-4 rounded-3xl border border-white/50 shadow-xl text-center">
							<h4 className="text-rosegold mb-1 italic font-bold uppercase tracking-widest text-xs">
								Groom's Family
							</h4>
							<p className="text-gray-800 font-bold text-sm">
								{groom.family_details?.parents}
							</p>
							<p className="text-gray-600 text-[10px] mt-0.5">
								{groom.family_details?.paternal_grandparents}
							</p>
							<p className="text-rosegold text-xs font-medium mt-1">
								{groom.family_details?.native_village}
							</p>
						</div>

						{quote && (
							<p className="text-[11px] text-gray-600 italic leading-relaxed bg-white/40 backdrop-blur-sm p-4 rounded-xl border border-white/30 text-center">
								"{quote}"
							</p>
						)}
					</Motion.div>
				</section>

				{/* Section 3: Scroll-Driven Polaroid Stack Gallery (Expanded) */}
				<PhotoStackGallery schedule={event.schedule} />

				{/* Section 4: Schedule List */}
				<section className="py-12 px-6 flex flex-col items-center justify-center">
					<Motion.div
						variants={slideUp}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						className="w-full max-w-sm bg-white/60 backdrop-blur-xl p-8 rounded-3xl border border-white/50 shadow-xl">
						<h2 className="text-center text-xs tracking-widest uppercase text-rosegold border-b border-rosegold/20 pb-3 mb-6 font-bold">
							Event Schedule
						</h2>
						<div className="space-y-6">
							{event.schedule?.map((evt, i) => (
								<div
									key={i}
									className="flex flex-col border-b border-dashed border-rosegold/20 pb-3 last:border-0">
									<div className="flex justify-between items-center">
										<span className="font-bold text-gray-800">{evt.event}</span>
										<span className="text-rosegold font-bold text-sm">
											{evt.time}
										</span>
									</div>
									{evt.notes && (
										<span className="text-[10px] text-gray-500 mt-1">
											{evt.notes}
										</span>
									)}
								</div>
							))}
						</div>
					</Motion.div>
				</section>

				{/* Section 5: Map & Venue Details */}
				<section className="min-h-dvh w-full flex flex-col items-center justify-center p-6 text-center">
					<Motion.div
						variants={slideUp}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						className="w-full max-w-sm">
						<div className="bg-white/60 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/50 mb-6">
							<h2 className="text-xs tracking-widest uppercase text-rosegold mb-1 font-bold">
								Venue
							</h2>
							<p className="font-bold text-gray-800 text-lg">
								{event.venue?.name}
							</p>
							<p className="text-gray-700 text-[10px] leading-tight mb-2">
								{event.venue?.address}
							</p>
							<p className="font-bold text-rosegold text-sm">{contact.phone}</p>
						</div>

						<div className="w-full h-48 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60">
							<iframe
								src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d256.88949005230506!2d72.85502972094996!3d19.147116754322408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7005a8fb41f%3A0xf416abb0aaf0df4f!2sAurum%20baquet%20Nesco!5e0!3m2!1sen!2sin!4v1775975650604!5m2!1sen!2sin"
								loading="lazy"
								referrerPolicy="no-referrer-when-downgrade"
								width="100%"
								height="100%"
								style={{ border: 0 }}
								allowFullScreen=""
								title="Venue Map"></iframe>
						</div>
						<p className="text-rosegold font-cursive text-5xl mt-8">
							See you there!
						</p>
					</Motion.div>
				</section>
			</div>
		</div>
	);
}

export default App;
