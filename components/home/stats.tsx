"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/data";

const formatter = new Intl.NumberFormat("fa-IR");

function Counter({ value, suffix }: { value: number; suffix: string }) {
	const ref = useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true, margin: "-40px" });
	const reduce = useReducedMotion();
	const [display, setDisplay] = useState(0);

	useEffect(() => {
		if (!inView) return;
		if (reduce) {
			setDisplay(value);
			return;
		}
		const controls = animate(0, value, {
			duration: 1.8,
			ease: [0.22, 1, 0.36, 1],
			onUpdate: (v) => setDisplay(Math.round(v)),
		});
		return () => controls.stop();
	}, [inView, value, reduce]);

	return (
		<span ref={ref}>
			{formatter.format(display)}
			{suffix}
		</span>
	);
}

export function Stats() {
	return (
		<section aria-label="آمار مرکز" className="px-3 md:px-6">
			<div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary text-primary-foreground">
				<dl className="grid grid-cols-2 lg:grid-cols-4">
					{stats.map((s, i) => (
						<div
							key={s.label}
							className={`flex flex-col gap-2 p-8 md:p-12 ${i % 2 === 0 ? "border-l border-primary-foreground/10" : ""} ${i < 2 ? "border-b border-primary-foreground/10 lg:border-b-0" : ""} ${i === 1 ? "lg:border-l" : ""}`}
						>
							<dd className="order-1 text-4xl font-black text-accent md:text-5xl">
								<Counter value={s.value} suffix={s.suffix} />
							</dd>
							<dt className="order-2 text-sm text-primary-foreground/75 md:text-base">
								{s.label}
							</dt>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
