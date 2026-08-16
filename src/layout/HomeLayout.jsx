import { ArrowLeft, MessageCircleHeart } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Topbar from "../components/Topbar";

const HomeLayout = () => {
	const location = useLocation();

	// Check if we are currently on the home/dashboard page
	const isDashboard = location.pathname === "/";

	return (
		<div className="min-h-screen bg-slate-50 font-sans relative">
			<Topbar />

			{/* Main Content Area where child pages will render */}
			<main>
				<Outlet />
			</main>

			{/* Floating Bottom-Right Buttons */}
			{!isDashboard && (
				// 1. Added flex and gap-4 to the container to place them side-by-side
				<div className="fixed bottom-6 right-6 z-50 flex items-center gap-4">
					<Link
						to="/"
						className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white shadow-xl px-5 py-3 rounded-full font-semibold transition-transform hover:scale-105">
						<ArrowLeft size={18} />
						Back to Dashboard
					</Link>

					{/* 2. Changed to <a> tag for external link */}
					{/* 3. Removed fixed positioning classes from here */}
					<a
						href="https://wa.me/447700900123?text=Hello!%20We%20will%20be%20attending%20the%20wedding!"
						target="_blank"
						rel="noreferrer"
						className="bg-green-500/90 backdrop-blur-md text-white p-3 rounded-full shadow-lg flex items-center justify-center hover:bg-green-600 transition-transform hover:scale-105 border border-green-400/50">
						<MessageCircleHeart size={24} />
					</a>
				</div>
			)}
		</div>
	);
};

export default HomeLayout;
