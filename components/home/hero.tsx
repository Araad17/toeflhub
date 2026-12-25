"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, PlayCircle, Sparkles } from "lucide-react";
import { LinkButton } from "@/components/site/primitives";
import { site } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
	const reduce = useReducedMotion();
	const up = (delay: number) => ({
		initial: reduce ? false : { opacity: 0, y: 24 },
		animate: { opacity: 1, y: 0 },
		transition: { duration: 0.7, delay, ease },
	});

	return (
		<section className="relative overflow-hidden pt-[153px] pb-16 md:pt-[157px] md:pb-24 lg:pt-36">
			<div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
				<div className="flex flex-col gap-7">
					<motion.div {...up(0)}>
						<span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 py-1.5 pr-1.5 pl-4 text-sm font-medium text-accent-foreground">
							<span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold">
								رونمایی
							</span>
							سیستم جدید آموزشی تافل هاب راه‌اندازی شد
						</span>
					</motion.div>

					<motion.h1
						{...up(0.1)}
						className="text-4xl font-black leading-[1.25] text-balance text-foreground md:text-6xl"
					>
						{site.name}
						<span className="mt-3 block text-primary">{site.slogan}</span>
					</motion.h1>

					<motion.p
						{...up(0.2)}
						className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground"
					>
						نردیک به سه سال همراه شما بوده‌ایم؛ اکنون با سیستم‌های آموزشی مدرن،
						استادان متخصص و استانداردهای بین‌المللی، گامی تازه برمی‌داریم. از چاپ
						چهارم امریکن فایل انتشارات آکسفورد تا افیشل گاید چاپ هشتم برای
						آمادگی تخصصی TOEFL iBT؛ تجربه‌ای متفاوت از یادگیری را آغاز کنید.
					</motion.p>

					<motion.div {...up(0.3)} className="flex flex-wrap gap-3">
						<LinkButton href="/programs">
							مشاهده برنامه‌ها
							<ArrowLeft aria-hidden="true" />
						</LinkButton>
						<LinkButton href="/programs/lms" variant="outline">
							<PlayCircle aria-hidden="true" />
							آشنایی با سیستم جدید
						</LinkButton>
					</motion.div>

					<motion.dl
						{...up(0.4)}
						className="flex gap-8 border-t border-border pt-6"
					>
						<div>
							<dt className="text-xs text-muted-foreground"> شاگردان برحال</dt>
							<dd className="text-2xl font-extrabold text-foreground">+ ۶۰۰</dd>
						</div>
						<div>
							<dt className="text-xs text-muted-foreground">رضایت خانواده‌ها</dt>
							<dd className="text-2xl font-extrabold text-foreground">٪۹۶</dd>
						</div>
					</motion.dl>
				</div>

				<motion.div
					initial={reduce ? false : { opacity: 0, scale: 0.96 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.9, delay: 0.15, ease }}
					className="relative mx-auto w-full max-w-xl"
				>
					<div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl border-8 border-card bg-muted shadow-2xl shadow-primary/15">
						<img
							src="/images/hero.png"
							alt="دانش‌آموزان در حال مطالعه گروهی در کتابخانه مرکز آموزشی تافل هاب"
							className="size-full object-cover"
						/>
						<div
							className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/60 to-transparent"
							aria-hidden="true"
						/>
					</div>

					<motion.div
						initial={reduce ? false : { opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.7, delay: 0.6, ease }}
						className="absolute -bottom-6 -right-2 flex max-w-[16rem] items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-xl md:-right-8"
					>
						<span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
							<Sparkles className="size-5" aria-hidden="true" />
						</span>
						<div>
							<p className="text-sm font-bold text-foreground">
								سیستم هوشمند تافل هاب
							</p>
							<p className="text-xs leading-relaxed text-muted-foreground">
								پنل یکپارچه دانش‌آموز، استاد و والدین
							</p>
						</div>
					</motion.div>

					<motion.div
						initial={reduce ? false : { opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.7, delay: 0.75, ease }}
						className="absolute top-1/3 -left-2 rounded-2xl bg-primary px-4 py-3 text-primary-foreground shadow-xl md:-left-8"
					>
						<p className="text-2xl font-black">۳</p>
						<p className="text-xs text-primary-foreground/75">سال تجربه</p>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
