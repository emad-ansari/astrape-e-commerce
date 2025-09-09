import { useState } from "react";
import { Link } from "react-router-dom";
import { TextField } from "@/components/common/text-field";
import { Button } from "@/components/ui/button";

import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
} from "@/components/ui/card";

interface SignUpSchema {
	name: string;
	email: string;
	password: string;
	nameError: string | null;
	emailError: string | null;
	passwordError: string | null;
}

const SignUpPage = () => {
	const [formData, setFormData] = useState<SignUpSchema>({
		name: "",
		email: "",
		password: "",
		nameError: null,
		emailError: null,
		passwordError: null,
	});
	const [loading, setLoading] = useState<boolean>(false);

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
    }
    console.log('form data: ', formData);

	return (
		<main className="min-h-screen flex items-center justify-center ">
			<Card className="w-[95%] max-w-md">
				<CardHeader className="text-center">
					<Link
						to="/"
						className="text-2xl font-bold  text-black mb-4"
					>
						Commerce_
					</Link>
					<CardTitle>Create your account</CardTitle>
					<CardDescription className="tracking-wide mt-0.5">
						Signup to start shoping with us
					</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="space-y-4">
						<TextField
							label={"Full Name"}
							type="text"
							placeholder="Enter your full name"
							errorMessage={formData.nameError}
							value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            className="focus:outline-1  focus:outline-purple-500"
                            
						/>
						<TextField
							label={"Email"}
							type="text"
							value={formData.email}
							placeholder="Enter your email"
							errorMessage={formData.emailError}
                            onChange= {(e) => handleInputChange("email", e.target.value)}
                            className="focus:outline-1  focus:outline-purple-500"
						/>
						<TextField
							label={"Password"}
							type="password"
							value={formData.password}
							placeholder="Create your password"
							errorMessage={formData.passwordError}
                            onChange= {(e) => handleInputChange("password", e.target.value)}
                            className="focus:outline-1  focus:outline-purple-500"
						/>
						<Button className="w-full py-2  bg-purple-500 hover:bg-purple-500/80 cursor-pointer ">
							{loading ? "Loading..." : "Create account"}
						</Button>
					</div>
				</CardContent>
				<CardFooter className="flex justify-center">
					<p className="text-sm text-gray-600">
						Already have an account?{" "}
						<Link
							to="/login"
							className="text-purple-500 text-sm font-medium"
						>
							Signin
						</Link>
					</p>
				</CardFooter>
			</Card>
		</main>
	);
};

export default SignUpPage;
