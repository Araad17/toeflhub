import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { LinkButton, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { news } from "@/lib/data";
import { cn } from "@/lib/utils";

export function News() {
	const [featured, ...rest] = news;
	return (
		<section className="py-20 md:py-28">
			<div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
				<Reveal>
					<SectionHeading
						eyebrow="اخبار و اطلاعیه‌ها"
						title="تازه‌ترین رویدادهای مرکز"
						description="از رونمایی سیستم‌های جدید تا زمان‌بندی ثبت‌نام‌ها؛ همیشه در جریان باشید."
					/>
				</Reveal>

				<div className="grid gap-6 lg:grid-cols-5">
					<Reveal className="lg:col-span-3">
						<article className="group relative flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground md:p-10">
							<img
								src="/images/gallery-graduation.png"
								alt=""
								aria-hidden="true"
								className="absolute inset-0 size-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105"
							/>
							<div
								className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent"
								aria-hidden="true"
							/>
							<div className="relative flex flex-col gap-4">
								<div className="flex items-center gap-3 text-xs">
									<span className="rounded-full bg-accent px-3 py-1 font-bold text-accent-foreground">
										{featured.type}
									</span>
									<span className="inline-flex items-center gap-1 text-primary-foreground/80">
										<Calendar className="size-3.5" aria-hidden="true" />
										<time>{featured.date}</time>
									</span>
								</div>
								<h3 className="text-2xl font-extrabold leading-snug text-balance md:text-3xl">
									<Link
										href={`/news/${featured.id}`}
										className="after:absolute after:inset-0 focus-visible:outline-none"
									>
										{featured.title}
									</Link>
								</h3>
								<p className="max-w-lg leading-relaxed text-primary-foreground/80">
									{featured.excerpt}
								</p>
							</div>
						</article>
					</Reveal>

					<ul className="flex flex-col gap-6 lg:col-span-2">
						{rest.map((item, i) => (
							<li key={item.id} className="flex-1">
								<Reveal delay={0.1 * (i + 1)} className="h-full">
									<article className="relative flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
										<div className="flex items-center gap-3 text-xs">
											<span
												className={cn(
													"rounded-full px-3 py-1 font-bold",
													item.type === "اطلاعیه"
														? "bg-accent/20 text-accent-foreground"
														: "bg-secondary text-primary",
												)}
											>
												{item.type}
											</span>
											<span className="inline-flex items-center gap-1 text-muted-foreground">
												<Calendar className="size-3.5" aria-hidden="true" />
												<time>{item.date}</time>
											</span>
										</div>
										<h3 className="text-lg font-bold leading-snug text-foreground">
											<Link
												href={`/news/${item.id}`}
												className="after:absolute after:inset-0 hover:text-primary focus-visible:outline-none"
											>
												{item.title}
											</Link>
										</h3>
										<p className="text-sm leading-relaxed text-muted-foreground">
											{item.excerpt}
										</p>
									</article>
								</Reveal>
							</li>
						))}
					</ul>
				</div>
				<LinkButton href="/news" variant="outline" className="self-center">
					مشاهده همه اخبار
					<ArrowLeft aria-hidden="true" />
				</LinkButton>
			</div>
		</section>
	);
}
