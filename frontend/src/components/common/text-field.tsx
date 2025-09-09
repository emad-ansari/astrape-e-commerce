import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement>  {
	label: string;
	errorMessage: string | null;
}

export const TextField: React.FC<TextFieldProps> = ({
	label,
	errorMessage,
	className,
	placeholder,
	type,
	value,
	...props
}) => {
	return (
		<div>
			<Label className="mb-1.5 ">{label}</Label>
			<input
				type={type}
				value = {value}
				className={cn("border border-gray-200 px-2 py-1.5 w-full rounded-lg placeholder:text-sm  transtion-outline duration-300 animate-ease-in", className)}
				placeholder={placeholder}
				{...props}
			/>
			{errorMessage && (
				<div className="mt-1 text-red-500 text-sm">{errorMessage}</div>
			)}
		</div>
	);
};
