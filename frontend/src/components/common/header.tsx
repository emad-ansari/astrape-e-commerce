import { Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";

const navItems = [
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
	{
		lable: "Support",
		href: "/support",
	},
];

export function Header() {
	const { user, logout } = useAuth();
	const { totalItems } = useCart();
	// const user = ""

	return (
		<header className="bg-purple-200/20 backdrop-blur-sm border-b border-gray-100/50 sticky top-0 z-50 animate-pulse animate-once">
			<div className="max-w-7xl mx-auto px-6 lg:px-8">
				<div className="flex items-center justify-between h-20">
					{/* Logo */}
					<Link
						to="/"
						className="text-2xl font-bold text-black tracking-tight hover:opacity-80 transition-opacity"
					>
						Commerce_
					</Link>

					{/* Navigation */}
					<nav className="hidden md:flex items-center space-x-10">
						{navItems.map((item, i) => (
							<Link
								key={i}
								to={item.href}
								className="text-gray-600 hover:text-black transition-colors font-medium"
							>
								{item.lable}
							</Link>
						))}
					</nav>

					{/* Actions */}
					<div className="flex items-center space-x-3">
						<Button
							variant="ghost"
							size="icon"
							className="hover:bg-purple-200/60 rounded-full"
						>
							<Search className="h-5 w-5 text-gray-600" />
						</Button>

						<Button
							variant="ghost"
							size="icon"
							className="relative hover:bg-purple-200/60  rounded-full"
							asChild
						>
							<Link to="/cart">
								<ShoppingBag className="h-5 w-5 text-gray-600" />
								{totalItems > 0 && (
									<Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-purple-200 text-black border-0 rounded-full">
										{totalItems}
									</Badge>
								)}
							</Link>
						</Button>

						{user ? (
							<div className="flex items-center space-x-3">
								<Button
									variant="ghost"
									onClick={logout}
									className="font-medium"
								>
									Logout
								</Button>
							</div>
						) : (
							<div className="flex items-center space-x-3">
								<Button
									variant="ghost"
									asChild
									className="font-medium hover:bg-purple-200/60"
								>
									<Link to="/login">Login</Link>
								</Button>
								<Button
									asChild
									className="bg-black hover:bg-gray-800 text-white font-medium px-6"
								>
									<Link to="/signup">Sign Up</Link>
								</Button>
							</div>
						)}
					</div>
				</div>
			</div>
		</header>
	);
}
