import React from "react";
import { useParams, Link } from "react-router-dom";
import {
	ArrowLeft,
	Music,
	MapPin,
	Camera,
	CalendarClock,
	MessageSquareHeart,
	Send,
	Gift,
	ListTodo,
	QrCode,
	Mic2,
} from "lucide-react";

const SHOWCASE_DATA = {
	wedding: {
		title: "Emily & Oliver",
		type: "Wedding Invitation",
		heroImage:
			"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
		description:
			"A breathtaking, elegant floral theme designed for classic weddings. We handle the design, photo curation, and background music setup to make your announcement unforgettable.",
		themeColor: "text-rose-500",
		bgGradient: "from-rose-50 to-white",
		features: [
			{ icon: Music, text: "Custom background romantic track" },
			{ icon: Camera, text: "Interactive couple's photo gallery" },
			{ icon: MapPin, text: "Google Maps integration for venue" },
			{ icon: MessageSquareHeart, text: "Digital RSVP & guestbook" },
		],
	},
	reception: {
		title: "Gala Evening",
		type: "Reception Party",
		heroImage:
			"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
		description:
			"A dark, sophisticated, and glamorous layout perfect for evening receptions and cocktail parties. We ensure your guests feel the premium vibe before they even arrive.",
		themeColor: "text-amber-500",
		bgGradient: "from-amber-50 to-white",
		features: [
			{ icon: CalendarClock, text: "Live event countdown timer" },
			{ icon: MapPin, text: "Venue directions & parking guide" },
			{ icon: MessageSquareHeart, text: "Dietary requirement collection" },
			{ icon: Camera, text: "Event schedule & itinerary" },
		],
	},
	birthday: {
		title: "Liam's 30th Bash",
		type: "Birthday Celebration",
		heroImage:
			"https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
		description:
			"A fun, energetic dark mode theme featuring countdown timers and RSVP integration. Perfect for milestone celebrations where excitement is key.",
		themeColor: "text-purple-500",
		bgGradient: "from-purple-900 to-slate-900",
		features: [
			{ icon: CalendarClock, text: "Live event countdown timer" },
			{ icon: MessageSquareHeart, text: "Digital RSVP collection" },
			{ icon: Music, text: "Embedded party playlist" },
			{ icon: Camera, text: "Interactive photo timeline" },
		],
	},
	babyshower: {
		title: "Baby Sophia",
		type: "Baby Shower",
		heroImage:
			"https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80",
		description:
			"A soft pastel theme designed to welcome the newest addition. We handle the gift registry links and interactive wishes wall so you can focus on the celebration.",
		themeColor: "text-blue-500",
		bgGradient: "from-blue-50 to-white",
		features: [
			{ icon: Gift, text: "Integrated gift registry links" },
			{ icon: MessageSquareHeart, text: "Interactive guest wishes wall" },
			{ icon: Camera, text: "Maternity photo gallery" },
			{ icon: MapPin, text: "Venue or virtual link integration" },
		],
	},
	corporate: {
		title: "Tech Gala 2027",
		type: "Corporate Event",
		heroImage:
			"https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
		description:
			"A minimalist corporate template featuring a keynote speaker schedule and QR check-in. Professional, sleek, and designed to impress your attendees.",
		themeColor: "text-emerald-500",
		bgGradient: "from-emerald-50 to-white",
		features: [
			{ icon: ListTodo, text: "Interactive keynote schedule" },
			{ icon: QrCode, text: "Unique QR code check-in" },
			{ icon: Mic2, text: "Speaker bios and details" },
			{ icon: MapPin, text: "Conference center directions" },
		],
	},
};

const TemplateShowcase = () => {
	// Grab the dynamic ID directly from the URL router
	const { id } = useParams();

	// Look up that ID in our data object
	const template = SHOWCASE_DATA[id];

	// Safety check just in case someone types an invalid URL
	if (!template) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-slate-800 mb-4">
						Template not found
					</h2>
					<Link to="/" className="text-sky-500 hover:underline">
						Return to Collection
					</Link>
				</div>
			</div>
		);
	}

	// Prepare a dynamic, pre-filled WhatsApp message
	const whatsappMessage = encodeURIComponent(
		`Hi moxmox! I'm interested in the ${template.title} layout for my event.`,
	);
	const whatsappLink = `https://wa.me/+917069509440?text=${whatsappMessage}`;

	return (
		<div className="min-h-screen bg-slate-50 font-sans pb-20">
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
					{/* Left Column: Phone Mockup */}
					<div className="lg:col-span-5 flex justify-center">
						<div className="w-[320px] h-[650px] bg-slate-900 rounded-[2.5rem] p-3 shadow-2xl relative border-[6px] border-slate-800">
							{/* Phone Notch */}
							<div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20"></div>

							{/* Screen Content */}
							<div
								className={`w-full h-full bg-gradient-to-b ${template.bgGradient} rounded-[2rem] overflow-hidden relative shadow-inner`}>
								<div className="h-[55%] relative">
									<img
										src={template.heroImage}
										alt="Invite Cover"
										className="w-full h-full object-cover"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
									<div className="absolute bottom-6 left-0 w-full text-center text-white px-4">
										<p className="text-xs uppercase tracking-widest mb-2 opacity-90">
											{template.type}
										</p>
										<h2 className="text-3xl font-serif">{template.title}</h2>
									</div>
								</div>
								<div className="p-6 text-center flex flex-col gap-4">
									<p className="text-sm text-slate-600">
										Join us in celebrating our special day.
									</p>
									<div className="bg-white rounded-xl shadow-sm p-4 border border-slate-100">
										<p className="text-xs font-bold text-slate-800 mb-1">
											EVENT DETAILS
										</p>
										<p className="text-xs text-slate-500">Curated by moxmox</p>
									</div>
									<button
										className={`w-full py-3 rounded-full text-white text-sm font-semibold shadow-md bg-slate-800 opacity-70 cursor-not-allowed`}>
										RSVP Example
									</button>
								</div>
							</div>
						</div>
					</div>

					{/* Right Column: Template Details & Request Pitch */}
					<div className="lg:col-span-7 flex flex-col justify-center">
						<span
							className={`text-sm font-bold tracking-wider uppercase ${template.themeColor} mb-2`}>
							Premium E-Invite
						</span>
						<h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4">
							{template.title} Layout
						</h1>
						<p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl">
							{template.description}
						</p>

						<div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-8">
							<h3 className="text-xl font-bold text-slate-900 mb-6">
								Included in this setup:
							</h3>
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
								{template.features.map((feature, idx) => {
									const Icon = feature.icon;
									return (
										<div key={idx} className="flex items-start gap-3">
											<div
												className={`p-2 rounded-lg bg-slate-50 ${template.themeColor}`}>
												<Icon size={20} />
											</div>
											<p className="text-sm text-slate-700 font-medium pt-1">
												{feature.text}
											</p>
										</div>
									);
								})}
							</div>
						</div>

						<div className="flex flex-col sm:flex-row gap-4 items-center">
							<a
								href={whatsappLink}
								target="_blank"
								rel="noopener noreferrer"
								className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold transition-all shadow-lg flex items-center justify-center gap-2">
								<Send size={18} />
								Request This Design
							</a>
							<p className="text-sm text-slate-500">
								Message us on WhatsApp to get started.
							</p>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
};

export default TemplateShowcase;
