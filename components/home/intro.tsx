import { ArrowLeft, Compass, Eye, Target } from "lucide-react";
import { LinkButton, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";

const pillars = [
	{
		icon: Target,
		title: "رسالت",
		text: "فراهم‌سازی آموزش باکیفیت و فرصت‌های برابر یادگیری از طریق سیستم‌های مدرن آموزشی، برنامه‌های تخصصی و کادر آموزشی توانمند.",
	},
	{
		icon: Eye,
		title: "چشم‌انداز",
		text: "تبدیل‌شدن به یکی از مراکز پیشگام آموزش زبان و مهارت‌های علمی در افغانستان و پیوند استعدادهای جوان با فرصت‌های جهانی.",
	},
	{
		icon: Compass,
		title: "رویکرد",
		text: "ارائه آموزش معیاری، کاربردی و نوین با بهره‌گیری از استادان متخصص و منابع معتبر بین‌المللی؛ با تمرکز بر پرورش مهارت‌های واقعی و توانمندسازی زبان‌آموزان.",
	},
];

export function Intro() {
	return (
		<section className="py-20 md:py-28">
			<div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
				<Reveal className="relative lg:col-span-5">
					<div className="relative overflow-hidden rounded-3xl">
						<img
							src="/images/about.png"
							alt="ساختمان مرکز آموزشی  تافل هاب"
							className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
						/>
					</div>
				</Reveal>

				<div className="flex flex-col justify-center gap-8 lg:col-span-7">
					<Reveal>
						<SectionHeading
							eyebrow="معرفی مرکز"
							title="جایی که استعدادها شکوفا می‌شوند و آینده‌ها ساخته می‌شوند!"
							description="اکادمی زبانهای بین‌المللی تافل هاب با نزدیک به سه سال تجربه در عرصه آموزش، گامی فراتر از شیوه‌های سنتی برداشته است. امروز با بهره‌گیری از استادان متخصص، منابع معتبر بین‌المللی و سیستم‌های آموزشی مدرن، از جمله مجموعه آموزشی امریکن انگلیش فایل، ویرایش چهارم، و منابع تخصصی آمادگی آزمون تافل، مسیر تازه‌ای برای یادگیری، رشد علمی و دستیابی به فرصت‌های جهانی فراهم می‌سازیم."
						/>
					</Reveal>

					<ul className="grid gap-4 sm:grid-cols-3">
						{pillars.map(({ icon: Icon, title, text }, i) => (
							<li key={title}>
								<Reveal delay={i * 0.1} className="h-full">
									<div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30">
										<Icon className="size-6 text-primary" aria-hidden="true" />
										<h3 className="font-bold text-foreground">{title}</h3>
										<p className="text-sm leading-relaxed text-muted-foreground">
											{text}
										</p>
									</div>
								</Reveal>
							</li>
						))}
					</ul>

					<Reveal>
						<LinkButton href="/about" variant="outline">
							مطالعه بیشتر
							<ArrowLeft aria-hidden="true" />
						</LinkButton>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
