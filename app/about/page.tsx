import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { CallToAction } from "@/components/site/cta";
import { achievements, team, timeline, values } from "@/lib/data";

export const metadata: Metadata = {
	title: "درباره ما",
	description:
		"تاریخچه، رسالت، چشم‌انداز، ارزش‌ها و تیم مدیریتی مرکز آموزشی تافل هاب.",
};

export default function AboutPage() {
	return (
		<>
			<PageHero
				eyebrow="درباره ما"
				title="بیش از سه سال ساختن آینده، یک کلاس در هر زمان"
				description="تافل هاب از یک آموزشگاه کوچک زبان به یکی از معتبرترین مراکز آموزشی شهر تبدیل شده است؛ با تکیه بر کیفیت، نوآوری و اعتماد خانواده‌ها."
				image="/images/about.png"
			/>

			<section className="py-20 md:py-28">
				<div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
					<Reveal>
						<SectionHeading
							eyebrow="تاریخچه"
							title="از سه کلاس تا یک سیستم آموزشی هوشمند"
							description="مسیر ما با ۲۰ دانش‌آموز آغاز شد. امروز هر سال بیش از شش صد دانش آموز در برنامه‌های ما شرکت می‌کنند و سیستم آموزشی جدید تافل هاب، نقطه عطف تازه‌ای در این مسیر است."
						/>
					</Reveal>
					<ol className="relative flex flex-col gap-8 border-r-2 border-border pr-8">
						{timeline.map((t, i) => (
							<li key={t.year} className="relative">
								<Reveal delay={i * 0.08}>
									<span
										className={`absolute -right-[2.6rem] top-1 size-5 rounded-full border-4 border-background ${i === timeline.length - 1 ? "bg-accent" : "bg-primary"}`}
										aria-hidden="true"
									/>
									<p className="text-sm font-bold text-primary">{t.year}</p>
									<h3 className="mt-1 text-lg font-bold text-foreground">
										{t.title}
									</h3>
									<p className="mt-1 text-sm leading-relaxed text-muted-foreground">
										{t.text}
									</p>
								</Reveal>
							</li>
						))}
					</ol>
				</div>
			</section>

			<section className="bg-primary py-20 text-primary-foreground md:py-28">
				<div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 md:px-8">
					<Reveal className="h-full">
						<div className="flex h-full flex-col gap-4 rounded-3xl border border-primary-foreground/15 p-8 md:p-10">
							<span className="text-sm font-bold text-accent">رسالت</span>
							<p className="text-2xl font-bold leading-relaxed text-balance">
								فراهم کردن آموزشی باکیفیت، عادلانه و انسانی که استعداد هر دانش
								آموز را کشف و شکوفا کند.
							</p>
						</div>
					</Reveal>
					<Reveal delay={0.1} className="h-full">
						<div className="flex h-full flex-col gap-4 rounded-3xl bg-accent p-8 text-accent-foreground md:p-10">
							<span className="text-sm font-bold">چشم‌انداز</span>
							<p className="text-2xl font-bold leading-relaxed text-balance">
								تا سال ۱۴۱۰، الگوی آموزش و یادگیری در سطح منطقه باشیم.
							</p>
						</div>
					</Reveal>
				</div>
				<div className="mx-auto mt-16 max-w-7xl px-5 md:px-8">
					<Reveal>
						<SectionHeading
							light
							eyebrow="ارزش‌های ما"
							title="اصولی که به آن پایبندیم"
						/>
					</Reveal>
					<ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{values.map((v, i) => (
							<li key={v.title}>
								<Reveal delay={i * 0.08}>
									<h3 className="border-t-2 border-accent pt-4 text-xl font-bold">
										{v.title}
									</h3>
									<p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
										{v.text}
									</p>
								</Reveal>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="py-20 md:py-28">
				<div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
					<Reveal>
						<SectionHeading
							align="center"
							eyebrow="تیم مدیریتی"
							title="افرادی که تافل هاب را می‌سازند"
							description="تیمی از متخصصان در حوزه آموزش، فناوری و مشاوره که با یک هدف مشترک کنار هم هستند."
						/>
					</Reveal>
					<ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{team.map((m, i) => (
							<li key={m.name}>
								<Reveal delay={i * 0.08}>
									<div className="group flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-8 text-center transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
										<span
											className="flex size-24 items-center justify-center rounded-t-full rounded-b-2xl bg-secondary text-2xl font-black text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
											aria-hidden="true"
										>
											{m.initials}
										</span>
										<div>
											<h3 className="text-lg font-bold text-foreground">
												{m.name}
											</h3>
											<p className="text-sm text-muted-foreground">{m.role}</p>
										</div>
									</div>
								</Reveal>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="bg-secondary py-20 md:py-28">
				<div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
					<Reveal>
						<img
							src="/images/gallery-graduation.png"
							alt="جشن فارغ‌التحصیلی دانش آموزان اکادمی تافل هاب"
							className="aspect-[4/3] w-full rounded-3xl object-cover"
						/>
					</Reveal>
					<div className="flex flex-col gap-8">
						<Reveal>
							<SectionHeading
								eyebrow="افتخارات"
								title="دستاوردهایی که به آن می‌بالیم"
							/>
						</Reveal>
						<ul className="flex flex-col gap-4">
							{achievements.map((a, i) => (
								<li key={a}>
									<Reveal delay={i * 0.08}>
										<div className="flex items-start gap-3 rounded-2xl bg-card p-4">
											<CheckCircle2
												className="mt-0.5 size-5 shrink-0 text-primary"
												aria-hidden="true"
											/>
											<span className="leading-relaxed text-foreground">
												{a}
											</span>
										</div>
									</Reveal>
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<div className="pt-20 md:pt-28">
				<CallToAction />
			</div>
		</>
	);
}
