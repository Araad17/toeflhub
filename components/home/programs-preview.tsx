import { ArrowLeft } from "lucide-react";
import { LinkButton, SectionHeading } from "@/components/site/primitives";
import { ProgramCard } from "@/components/site/program-card";
import { Reveal } from "@/components/site/reveal";
import { programs } from "@/lib/data";

export function ProgramsPreview() {
	return (
		<section className="bg-secondary py-20 md:py-28">
			<div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
				<div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
					<Reveal>
						<SectionHeading
							eyebrow=" برنامه های آموزشی"
							title="برنامه های زمستانی تافل هاب"
							description="از آموزش زبان‌های بین‌المللی تا مهارت‌های کمپیوتر و برنامه‌های تخصصی آمادگی آزمونهای بین المللی و مهارت های بازار کار؛ مسیر یادگیری متناسب با اهداف و سطح شما."
						/>
					</Reveal>
					<Reveal>
						<LinkButton href="/programs" variant="outline">
							مشاهده تمام برنامه‌ها
							<ArrowLeft aria-hidden="true" />
						</LinkButton>
					</Reveal>
				</div>

				<ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{programs.slice(0, 3).map((p, i) => (
						<li key={p.slug}>
							<Reveal delay={i * 0.1} className="h-full">
								<ProgramCard program={p} />
							</Reveal>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
