import { MessageSquareHeart } from "lucide-react";
import { Link } from "react-router-dom";

const Topbar = () => {
	return (
		<>
			<header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 shadow-sm">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between relative">
					{/* Left: Logo */}
					<div className="flex items-center z-10">
						<Link to="/">
							<img
								src="/moxmox.png"
								alt="moxmox logo"
								className="h-8 sm:h-10 md:h-12 object-contain drop-shadow-sm transition-all"
							/>
						</Link>
					</div>

					{/* Center: Brand Name */}
					<div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none">
						<p
							className="text-2xl sm:text-3xl md:text-4xl text-slate-800 pointer-events-auto hover:text-slate-600 transition-colors"
							style={{ fontFamily: "'Cherry Bomb One', cursive" }}>
							MOXMOX
						</p>
					</div>

					{/* Right: Contact Button */}
					<div className="flex items-center z-10">
						<a
							href="https://wa.me/+917069509440"
							target="_blank"
							rel="noopener noreferrer"
							/* p-2 makes it a nice square button on mobile, sm:px-4 sm:py-2 expands it on larger screens */
							className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-medium p-2.5 sm:px-4 sm:py-2 rounded-xl transition shadow-sm hover:shadow-md">
							<MessageSquareHeart className="w-5 h-5" />
							{/* Text is hidden on mobile, and only visible on screens small (sm) and larger */}
							<span className="hidden sm:inline text-sm">Contact MOXMOX</span>
						</a>
					</div>
				</div>
			</header>
		</>
	);
};

export default Topbar;
