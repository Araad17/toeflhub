import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/data";

export function Logo({
	light = false,
	className,
}: {
	light?: boolean;
	className?: string;
}) {
	return (
		<Link
			href="/"
			className={cn("flex items-center gap-3", className)}
			aria-label={`${site.name} - صفحه اصلی`}
		>
			<span className="size-[52px] shrink-0 overflow-hidden rounded-full">
				<Image
					src="/images/toefl-hub-logo.png"
					alt=""
					width={837}
					height={768}
					priority
					className="h-full w-full scale-[1.14] object-cover"
				/>
			</span>
			<span className="flex flex-col leading-tight">
				<span
					className={cn(
						"text-lg font-extrabold",
						light ? "text-primary-foreground" : "text-foreground",
					)}
				>
					{site.shortName}
				</span>
				<span
					className={cn(
						"text-xs",
						light ? "text-primary-foreground/70" : "text-muted-foreground",
					)}
				>
					نهاد موفقیت
				</span>
			</span>
		</Link>
	);
}
