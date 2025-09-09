import potted_succulent_plant from "@/assets/oh-so-cute-planter-lilac-1.jpg";
import mechanial_keyboard from "@/assets/white-mechanical-keyboard.jpg";
import modern_lounge_arm_chair from "@/assets/modern-arm-chair.jpg";
import white_lather_sneaker from "@/assets/white-sneaker.jpg";
import blue_sneaker from "@/assets/blue-sneaker.jpg";
import modern_gaming_console from "@/assets/gaming-console.png";
import pro_audio_mixer from "@/assets/pro-audio-mixer.png";
import tropical_paradise_plant from "@/assets/modern-tree-plant.png";

export interface Product {
	id: string;
	name: string;
	price: number;
	image: string;
	category: string;
	description?: string;
}

export const products: Product[] = [
	{
		id: "1",
		name: "Pro Audio Mixer",
		price: 219.99,
		image: pro_audio_mixer,
		category: "Technology",
		description:
			"Professional-grade audio mixer for studio and live performances",
	},
	{
		id: "2",
		name: "Potted Succulent Plant",
		price: 24.99,
		image: potted_succulent_plant,
		category: "Home",
		description: "Beautiful succulent plant in a stylish ceramic pot",
	},
	{
		id: "3",
		name: "Modern Lounge Armchair",
		price: 299.99,
		image: modern_lounge_arm_chair,
		category: "Home",
		description: "Comfortable modern armchair perfect for any living space",
	},
	{
		id: "4",
		name: "Retro Handheld Console",
		price: 89.99,
		image: modern_gaming_console,
		category: "Technology",
		description: "Classic handheld gaming console with built-in games",
	},
	{
		id: "5",
		name: "Horizon Glow Sneakers",
		price: 129.99,
		image: blue_sneaker,
		category: "Footwear",
		description: "Stylish athletic sneakers with gradient design",
	},
	{
		id: "6",
		name: "Tropical Paradise Plant",
		price: 34.99,
		image: tropical_paradise_plant,
		category: "Home",
		description: "Lush tropical plant to brighten up your home",
	},
	{
		id: "7",
		name: "Classic Off-White Trainers",
		price: 89.99,
		image: white_lather_sneaker,
		category: "Footwear",
		description: "Timeless white leather sneakers for everyday wear",
	},
	{
		id: "8",
		name: "Vibrant Work Boots",
		price: 149.99,
		image: "/orange-work-boots-with-laces.jpg",
		category: "Footwear",
		description: "Durable work boots with vibrant orange color",
	},
	{
		id: "9",
		name: "Vintage Mechanical Keyboard",
		price: 159.99,
		image: mechanial_keyboard,
		category: "Technology",
		description: "Premium mechanical keyboard with vintage aesthetics",
	},
];

export const categories = ["All", "Technology", "Footwear", "Home"];
