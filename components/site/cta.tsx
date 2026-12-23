import { ArrowLeft, Phone } from "lucide-react";
import { LinkButton } from "./primitives";
import { Reveal } from "./reveal";

export function CallToAction() {
	return (
		<section className="px-3 pb-20 md:px-6 md:pb-28">
			<Reveal>
				<div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-accent px-6 py-16 text-center md:px-12 md:py-20">
					<div
						className="absolute -bottom-1/2 left-1/2 aspect-square w-[140%] -translate-x-1/2 rounded-full border-2 border-accent-foreground/10 md:w-[90%]"
						aria-hidden="true"
					/>
					<div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
						<h2 className="text-3xl font-black leading-tight text-balance text-accent-foreground md:text-5xl">
							آماده‌اید فصل تازه‌ای از یادگیری را آغاز کنید؟
						</h2>
						<p className="text-lg leading-relaxed text-pretty text-accent-foreground/80">
							ثبت‌نام دوره های زمستان آغاز شده است. برای آشنایی بیشتر با برنامه‌ها
							یا دریافت مشاوره رایگان با ما در تماس باشید.
						</p>
						<div className="flex flex-wrap justify-center gap-3">
							<LinkButton href="/register">
								ثبت‌نام آنلاین
								<ArrowLeft aria-hidden="true" />
							</LinkButton>
							<LinkButton
								href="/contact"
								variant="outline"
								className="border-accent-foreground/20 bg-transparent text-accent-foreground hover:bg-accent-foreground/10"
							>
								<Phone aria-hidden="true" />
								دریافت مشاوره
							</LinkButton>
						</div>
					</div>
				</div>
			</Reveal>
		</section>
	);
}
