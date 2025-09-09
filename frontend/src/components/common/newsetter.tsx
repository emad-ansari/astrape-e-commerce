
import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { useToast } from "@/hooks/use-toast";

export function Newsletter() {
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	// const { toast } = useToast();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!email) return;

		setLoading(true);

		// Simulate API call
		await new Promise((resolve) => setTimeout(resolve, 1000));

		// toast({
		// 	title: "Welcome to our newsletter!",
		// 	description:
		// 		"You'll receive 20% off your first purchase via email.",
		// });

		setEmail("");
		setLoading(false);
	};

	return (
		<section className="bg-gradient-to-br from-purple-200/60 via-purple-100/40 to-purple-200/60 py-20">
			<div className="max-w-7xl mx-auto px-6 lg:px-8">
				<div className="max-w-2xl">
					<div className="mb-10">
						<h2 className="text-2xl font-bold text-black mb-6 tracking-tight">
							Commerce_
						</h2>
						<h3 className="text-4xl font-bold text-black mb-8 text-balance leading-tight">
							Join our newsletter and get 20%{" "}
							<br className="hidden sm:block" />
							off your first purchase with us.
						</h3>
					</div>

					<form
						onSubmit={handleSubmit}
						className="flex gap-4 max-w-lg"
					>
						<Input
							type="email"
							placeholder="Your Email Address"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
							className="flex-1 bg-white/90 backdrop-blur-sm border-white/50 shadow-sm h-12 px-4 text-base placeholder:text-gray-400"
						/>
						<Button
							type="submit"
							disabled={loading}
							className="bg-purple-600 hover:bg-purple-700 text-white px-8 h-12 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 btn-hover"
						>
							{loading ? "Joining..." : "Join"}
						</Button>
					</form>
				</div>
			</div>
		</section>
	);
}
