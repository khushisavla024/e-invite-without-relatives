import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WeddingInvites from "./pages/WeddingInvites";
import Dashboard from "./pages/Dashboard";
import MundanSpiderman from "./pages/MundanSpiderman";
import Gallery from "./pages/Gallery";
import TemplateShowcase from "./pages/TemplateShowcase";
import HomeLayout from "./layout/HomeLayout";

function App() {
	return (
		<Router>
			<Routes>
				{/* Wrap all your pages inside the HomeLayout */}
				<Route element={<HomeLayout />}>
					{/* Render Dashboard on the root route */}
					<Route path="/" element={<Dashboard />} />

					{/* The dynamic Template Showcase route */}
					<Route path="/showcase/:id" element={<TemplateShowcase />} />

					{/* Dedicated Route for Wedding Invites */}
					<Route path="/wedding-invites" element={<WeddingInvites />} />
					<Route path="/mundan" element={<MundanSpiderman />} />
					<Route path="/birthday" element={<Gallery />} />
				</Route>
			</Routes>
		</Router>
	);
}

export default App;
