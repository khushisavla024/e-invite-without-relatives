import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
	Heart,
	PartyPopper,
	Sparkles,
	Baby,
	Briefcase,
	Eye,
	ExternalLink,
	Plus,
	Search,
	MessageSquareHeart,
} from "lucide-react";

// 1. Updated data structure with previewRoute and openRoute
const INVITES_DATA = [
	{
		id: "wedding",
		title: "Emily & Oliver",
		type: "Wedding Invitation",
		category: "Wedding",
		date: "Dec 09, 2026",
		previewRoute: "/showcase/wedding",
		openRoute: "/wedding-invites",
		image:
			"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
		badgeColor: "bg-rose-100 text-rose-700 border-rose-200",
		icon: Heart,
		description:
			"Classic floral theme with soft background music and dynamic photo stack.",
		active: true,
	},
	{
		id: "reception",
		title: "Gala Evening Reception",
		type: "Reception Party",
		category: "Reception",
		date: "Dec 10, 2026",
		previewRoute: "/showcase/reception",
		openRoute: "/reception",
		image:
			"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80",
		badgeColor: "bg-amber-100 text-amber-700 border-amber-200",
		icon: Sparkles,
		description:
			"Elegant evening dinner & dance invitation format with Google Maps integration.",
		active: true,
	},
	{
		id: "mundan",
		title: "Liam's Mundan Bash",
		type: "Mundan Celebration",
		category: "Mundan",
		date: "Jan 15, 2027",
		previewRoute: "/showcase/mundan",
		openRoute: "/mundan",
		image:
			"https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80",
		badgeColor: "bg-purple-100 text-purple-700 border-purple-200",
		icon: PartyPopper,
		description:
			"Fun, energetic dark mode theme featuring countdown timers and RSVP integration.",
		active: true,
	},
	{
		id: "babyshower",
		title: "Welcome Baby Sophia",
		type: "Baby Shower",
		category: "Baby Shower",
		date: "Feb 02, 2027",
		previewRoute: "/showcase/babyshower",
		openRoute: "/showcase/babyshower",
		image:
			"https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80",
		badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
		icon: Baby,
		description:
			"Soft pastel theme with gift registry links and interactive wishes wall.",
		active: true,
	},
	{
		id: "corporate",
		title: "Annual Tech Gala 2027",
		type: "Corporate Event",
		category: "Corporate",
		date: "Mar 20, 2027",
		previewRoute: "/showcase/corporate",
		openRoute: "/showcase/corporate",
		image:
			"https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=600&q=80",
		badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
		icon: Briefcase,
		description:
			"Minimalist corporate template with keynote speaker schedule and QR check-in.",
		active: true,
	},
];

const Dashboard = () => {
	const navigate = useNavigate();
	const [search, setSearch] = useState("");
	const [selectedCategory, setSelectedCategory] = useState("All");

	const categories = [
		"All",
		"Wedding",
		"Reception",
		"Birthday",
		"Baby Shower",
		"Corporate",
	];

	const filteredInvites = INVITES_DATA.filter((invite) => {
		const matchesCategory =
			selectedCategory === "All" || invite.category === selectedCategory;
		const matchesSearch =
			invite.title.toLowerCase().includes(search.toLowerCase()) ||
			invite.type.toLowerCase().includes(search.toLowerCase());
		return matchesCategory && matchesSearch;
	});

	return (
		<div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
			{/* Main Container */}
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Banner */}
				<div className="bg-gradient-to-r from-sky-400 via-rose-400 to-amber-400 rounded-3xl p-6 sm:p-8 text-white shadow-lg mb-8 relative overflow-hidden">
					<div className="relative z-10 max-w-xl">
						<span className="text-xs uppercase font-bold tracking-widest bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
							E-Invite Collection
						</span>
						<h2 className="text-2xl sm:text-4xl font-extrabold mt-3 mb-2">
							Manage & Share Your Event Invitations
						</h2>
						<p className="text-white/90 text-sm sm:text-base font-medium">
							Select any card below to view live templates, manage event
							details, or generate instant invitation links.
						</p>
					</div>
				</div>

				{/* Search & Categories Bar */}
				<div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
					{/* Category Filter Pills */}
					<div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
						{categories.map((cat) => (
							<button
								key={cat}
								onClick={() => setSelectedCategory(cat)}
								className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
									selectedCategory === cat
										? "bg-slate-800 text-white shadow-md"
										: "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
								}`}>
								{cat}
							</button>
						))}
					</div>

					{/* Search Box */}
					<div className="relative w-full md:w-72">
						<Search
							size={16}
							className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
						/>
						<input
							type="text"
							placeholder="Search invitations..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50"
						/>
					</div>
				</div>

				{/* Invitation Cards Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredInvites.map((invite) => {
						const Icon = invite.icon;
						return (
							<div
								key={invite.id}
								className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
								{/* Card Thumbnail Image */}
								<div className="relative h-48 w-full overflow-hidden bg-slate-100">
									<img
										src={invite.image}
										alt={invite.title}
										className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

									<span
										className={`absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-lg border backdrop-blur-md ${invite.badgeColor}`}>
										{invite.type}
									</span>

									<div className="absolute bottom-3 left-3 right-3 flex justify-between items-end text-white">
										<span className="text-xs font-medium bg-black/40 px-2 py-1 rounded-md backdrop-blur-sm">
											{invite.date}
										</span>
										<div className="p-1.5 rounded-full bg-white/20 backdrop-blur-md text-white">
											<Icon size={16} />
										</div>
									</div>
								</div>

								{/* Card Body */}
								<div className="p-5 flex-1 flex flex-col justify-between">
									<div>
										<h3 className="font-bold text-slate-900 text-lg group-hover:text-sky-500 transition-colors">
											{invite.title}
										</h3>
										<p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
											{invite.description}
										</p>
									</div>

									{/* Actions */}
									<div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
										{invite.active ? (
											<>
												{/* 2. Preview Button - Internal Navigation */}
												<button
													onClick={() => navigate(invite.previewRoute)}
													className="flex-1 flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2.5 px-3 rounded-xl transition">
													<Eye size={14} /> Preview
												</button>

												{/* Open Link - New Tab Route */}
												<Link
													to={invite.openRoute}
													target="_blank"
													rel="noopener noreferrer"
													className="flex-1 flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs py-2.5 px-3 rounded-xl transition shadow-sm">
													Open
												</Link>
											</>
										) : (
											<span className="w-full text-center py-2 text-xs font-semibold text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
												Template Coming Soon
											</span>
										)}
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</main>
		</div>
	);
};

export default Dashboard;
