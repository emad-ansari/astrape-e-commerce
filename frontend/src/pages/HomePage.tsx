import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { Newsletter } from "@/components/common/newsetter";
import { ProductGrid } from "@/components/common/product-grid";
import { products } from "@/lib/products";

export const HomePage = () => {
	const featuredProducts = products.slice(0, 6);
	return (
		<div className="min-h-screen bg-white">
			<Header />
			<main>
				<section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 ">
					<div className="text-center mb-16 animate-fade-up">
						<h1 className="text-6xl font-bold text-gray-900 mb-8 text-balance leading-tight">
							Discover Amazing Products
						</h1>
						<p className="text-xl text-gray-500 max-w-2xl mx-auto text-pretty leading-relaxed">
							Explore our curated collection of technology, home
							goods, and footwear designed for modern living.
						</p>
					</div>

					<ProductGrid products={featuredProducts} />
				</section>

				<Newsletter />
			</main>
			<Footer />
		</div>
	);
};
