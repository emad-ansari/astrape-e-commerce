import { Link } from "react-router-dom";

const footerLinkItems = [
	{
		lable: "Home",
		href: "/home",
	},
	{
		lable: "Shop",
		href: "/shop",
	},
	{
		lable: "Collections",
		href: "/collections",
	},
	{
		lable: "Blog",
		href: "/blog",
	},
];

const footerInfoItems = [
	{
		lable: "Terms & Conditions",
		href: "/terms",
	},
	{
		lable: "Privacy policy",
		href: "/privacy",
	},
	{
		lable: "Supports",
		href: "/support",
	},
	{
		lable: "404",
		href: "/404",
	},
];

export function Footer() {
	return (
		<footer className="bg-white border-t border-gray-100 py-12">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
					{/* Brand */}
					<div className="md:col-span-1">
						<Link to="/" className="text-2xl font-bold text-black">
							Commerce_
						</Link>
					</div>

					{/* Pages */}
					<div>
						<h4 className="font-semibold text-gray-900 mb-4">
							Pages
						</h4>
						<ul className="space-y-3">
							{footerLinkItems.map((item, i) => (
								<li key={i}>
									<Link
										to={item.href}
										className="text-gray-600 hover:text-gray-900 transition-colors"
									>
										{item.lable}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Information */}
					<div>
						<h4 className="font-semibold text-gray-900 mb-4">
							Information
						</h4>
						<ul className="space-y-3">
							{footerInfoItems.map((info, i) => (
								<li key = {i}>
									<Link
										to = {info.href}
										className="text-gray-600 hover:text-gray-900 transition-colors"
									>
										{info.lable}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>
				<div className="border-t border-gray-100 mt-12 pt-8">
					<p className="text-gray-500 text-sm">
						Created by Mohammad Emad © 2025
					</p>
				</div>
			</div>
		</footer>
	);
}
