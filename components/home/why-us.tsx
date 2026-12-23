import {
	Award,
	Building2,
	Cpu,
	GraduationCap,
	Heart,
	Users,
} from "lucide-react";
import { SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { features } from "@/lib/data";

const icons = {
	graduation: GraduationCap,
	cpu: Cpu,
	users: Users,
	award: Award,
	heart: Heart,
	building: Building2,
} as const;

export function WhyUs() {
	return (
		<section className="py-20 md:py-28">
			<div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
				<Reveal>
					<SectionHeading
						align="center"
						eyebrow="چرا تافل هاب؟"
						title="آنچه ما را متمایز می‌کند"
						description="ترکیبی از تجربه، فناوری و توجه فردی که یادگیری را برای هر فراگیر معنادار می‌کند."
					/>
				</Reveal>

				<ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
					{features.map((f, i) => {
						const Icon = icons[f.icon as keyof typeof icons];
						return (
							<li key={f.title} className="bg-card">
								<Reveal delay={(i % 3) * 0.08} className="h-full">
									<div className="group flex h-full flex-col gap-4 p-8 transition-colors duration-300 hover:bg-primary">
										<span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
											<Icon className="size-6" aria-hidden="true" />
										</span>
										<h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-primary-foreground">
											{f.title}
										</h3>
										<p className="text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-primary-foreground/75">
											{f.text}
										</p>
									</div>
								</Reveal>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
