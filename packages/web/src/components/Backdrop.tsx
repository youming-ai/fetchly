import { useEffect, useRef } from "react";

/**
 * The page's backdrop: a planet limb filling the upper-right corner — a violet dust
 * surface, a violet rim, sparse dark motes on the white page.
 *
 * Decorative only (the parent marks it hidden). The dust is painted once into an
 * offscreen canvas and drawn rotated under a fixed rim, so the loop only clears the
 * visible canvas, strokes a cached arc and re-draws one bitmap.
 */
export function Backdrop({ className = "" }: { className?: string }) {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const context = canvas?.getContext("2d");
		if (!canvas || !context) return;

		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
		const surface = document.createElement("canvas");
		const surfaceContext = surface.getContext("2d");
		if (!surfaceContext) return;

		type Star = { x: number; y: number; r: number; alpha: number; glow: boolean };
		type Streak = { x1: number; y1: number; x2: number; y2: number; alpha: number };

		let width = 0;
		let height = 0;
		let dpr = 1;
		let cx = 0;
		let cy = 0;
		let radius = 0;
		let frame = 0;
		let running = false;
		let visible = true;
		let angle = 0;
		let stars: Star[] = [];
		let streaks: Streak[] = [];
		let rim: CanvasGradient | null = null;

		/** A limb in the top-right corner: it must clear the centred headline. */
		const geometry = () => {
			cx = width * 1.1;
			cy = -width * 0.3;
			radius = width * 0.5;
			rim = context.createLinearGradient(width * 0.3, 0, width, height * 0.85);
			rim.addColorStop(0, "rgba(167, 139, 250, 0.9)");
			rim.addColorStop(0.5, "rgba(124, 58, 237, 1)");
			rim.addColorStop(1, "rgba(139, 92, 246, 0.75)");
		};

		const seedStars = () => {
			const count = Math.round((width * height) / 2600);
			stars = Array.from({ length: count }, () => {
				let x = Math.random() * width;
				let y = Math.random() * height;
				// Keep the void a void: no stars on the planet's face.
				for (let tries = 0; tries < 8 && Math.hypot(x - cx, y - cy) < radius; tries += 1) {
					x = Math.random() * width;
					y = Math.random() * height;
				}
				const bright = Math.random();
				return {
					x,
					y,
					r: 0.5 + bright * 1.1,
					alpha: 0.12 + bright * 0.42,
					glow: bright > 0.93,
				};
			});
		};

		const seedStreaks = () => {
			streaks = Array.from({ length: 46 }, () => {
				const theta = Math.random() * Math.PI * 2;
				const length = 8 + Math.random() * 44;
				const start = radius - 3;
				return {
					x1: cx + Math.cos(theta) * start,
					y1: cy + Math.sin(theta) * start,
					x2: cx + Math.cos(theta) * (start - length),
					y2: cy + Math.sin(theta) * (start - length),
					alpha: 0.06 + Math.random() * 0.16,
				};
			});
		};

		const paintSurface = () => {
			// The whole disc, not just the part in view: the surface turns, and every part of
			// it reaches the canvas sooner or later.
			const side = radius * 2;
			// Capped so a wide screen's disc stays a modest bitmap.
			const scale = Math.min(dpr, 2560 / side);
			const size = Math.max(1, Math.round(side * scale));
			surface.width = size;
			surface.height = size;

			// Density is set by the canvas area over the part of the disc in view, so the
			// dust looks the same at any width; that part's area is estimated by sampling.
			const left = Math.max(0, cx - radius);
			const right = Math.min(width, cx + radius);
			const top = Math.max(0, cy - radius);
			const bottom = Math.min(height, cy + radius);
			const samples = 2000;
			let inside = 0;
			for (let i = 0; i < samples; i += 1) {
				const x = left + Math.random() * (right - left);
				const y = top + Math.random() * (bottom - top);
				if (Math.hypot(x - cx, y - cy) < radius) inside += 1;
			}
			const visibleArea = (Math.max(inside, 1) / samples) * (right - left) * (bottom - top);
			const density = (width * height * 0.012) / visibleArea;
			// The core never comes nearer the canvas than its closest corner; leave it empty.
			const nearest = Math.hypot(
				cx - Math.min(Math.max(cx, 0), width),
				cy - Math.min(Math.max(cy, 0), height),
			);
			// Capped: a sliver of disc in view would otherwise ask for millions.
			const motes = Math.min(
				800_000,
				Math.round(density * Math.PI * (radius * radius - nearest * nearest)),
			);

			// Hundreds of thousands of motes: written as pixels, since a fillRect each takes
			// a quarter of a second.
			const image = surfaceContext.createImageData(size, size);
			const pixels = image.data;
			/** A mote as fillRect would paint it: area coverage per pixel, blended source-over. */
			const dot = (x: number, y: number, extent: number, rgb: number[], alpha: number) => {
				const x0 = x * scale;
				const y0 = y * scale;
				const x1 = x0 + extent * scale;
				const y1 = y0 + extent * scale;
				for (let py = Math.floor(y0); py < Math.min(size, Math.ceil(y1)); py += 1) {
					for (let px = Math.floor(x0); px < Math.min(size, Math.ceil(x1)); px += 1) {
						const cover =
							(Math.min(x1, px + 1) - Math.max(x0, px)) * (Math.min(y1, py + 1) - Math.max(y0, py));
						const source = Math.min(1, alpha) * cover;
						const i = (py * size + px) * 4;
						const below = (pixels[i + 3] / 255) * (1 - source);
						const out = source + below;
						if (out <= 0) continue;
						pixels[i] = (rgb[0] * source + pixels[i] * below) / out;
						pixels[i + 1] = (rgb[1] * source + pixels[i + 1] * below) / out;
						pixels[i + 2] = (rgb[2] * source + pixels[i + 2] * below) / out;
						pixels[i + 3] = out * 255;
					}
				}
			};
			const limb = [109, 40, 217];
			const lilac = [167, 139, 250];
			const violet = [168, 85, 247];
			const magenta = [217, 70, 239];

			for (let placed = 0; placed < motes; ) {
				const x = Math.random() * side;
				const y = Math.random() * side;
				const distance = Math.hypot(x - radius, y - radius);
				if (distance > radius || distance < nearest) continue;
				placed += 1;

				const closeness = 1 - Math.min(1, (radius - distance) / (radius * 0.9));
				const extent = closeness > 0.8 ? 1.4 : 1;
				const roll = Math.random();
				if (closeness > 0.94 && roll > 0.35) {
					// The bright band hugging the limb.
					dot(x, y, extent, limb, 0.35 + Math.random() * 0.5);
				} else if (roll > 0.55) {
					dot(x, y, extent, lilac, 0.1 + closeness * 0.55);
				} else if (roll > 0.22) {
					dot(x, y, extent, violet, 0.08 + closeness * 0.5);
				} else {
					dot(x, y, extent, magenta, 0.05 + closeness * 0.4);
				}
			}
			surfaceContext.putImageData(image, 0, 0);
		};

		const paintFrame = () => {
			context.clearRect(0, 0, width, height);

			for (const star of stars) {
				context.fillStyle = `rgba(30, 16, 51, ${star.alpha * 0.35})`;
				if (star.glow) {
					context.save();
					context.shadowColor = "rgba(124, 58, 237, 0.6)";
					context.shadowBlur = 6;
					context.beginPath();
					context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
					context.fill();
					context.restore();
				} else {
					context.fillRect(star.x, star.y, star.r, star.r);
				}
			}

			// Short streaks running inward from the limb, the way a lit atmosphere bleeds.
			context.strokeStyle = "rgba(124, 58, 237, 1)";
			context.lineWidth = 0.6;
			for (const streak of streaks) {
				if (streak.x1 < -60 || streak.y1 < -60) continue;
				if (streak.x2 > width + 60 || streak.y2 > height + 60) continue;
				context.globalAlpha = streak.alpha;
				context.beginPath();
				context.moveTo(streak.x1, streak.y1);
				context.lineTo(streak.x2, streak.y2);
				context.stroke();
			}
			context.globalAlpha = 1;

			// The surface turns under a fixed rim, so only the dust is redrawn rotated.
			context.save();
			context.translate(cx, cy);
			context.rotate(angle);
			context.translate(-cx, -cy);
			context.drawImage(surface, cx - radius, cy - radius, radius * 2, radius * 2);
			context.restore();

			if (rim) {
				context.save();
				context.strokeStyle = rim;
				context.shadowColor = "rgba(167, 139, 250, 0.6)";
				context.shadowBlur = 18;
				context.lineWidth = 1.6;
				context.beginPath();
				context.arc(cx, cy, radius, 0, Math.PI * 2);
				context.stroke();
				context.shadowBlur = 0;
				context.lineWidth = 6;
				context.globalAlpha = 0.18;
				context.stroke();
				context.restore();
			}
		};

		const resize = () => {
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			if (!width || !height) return;
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			context.setTransform(dpr, 0, 0, dpr, 0, 0);
			geometry();
			seedStars();
			seedStreaks();
			paintSurface();
			paintFrame();
		};

		let previous = performance.now();
		const tick = (time: number) => {
			const delta = Math.min(80, time - previous);
			previous = time;
			angle += (delta / 1000) * 0.02;
			paintFrame();
			frame = requestAnimationFrame(tick);
		};

		const start = () => {
			// The IntersectionObserver's first callback arrives after the initial start();
			// without this guard that second call leaves a second loop running forever.
			if (running || !visible) return;
			if (reduced.matches || document.hidden) {
				paintFrame();
				return;
			}
			running = true;
			previous = performance.now();
			frame = requestAnimationFrame(tick);
		};
		const stop = () => {
			running = false;
			cancelAnimationFrame(frame);
		};
		const restart = () => {
			stop();
			start();
		};
		const onResize = () => {
			stop();
			resize();
			start();
		};

		const layout = new ResizeObserver(onResize);
		layout.observe(canvas);
		// The hero scrolls away; a full-viewport canvas at 60 fps behind static text is not worth it.
		const viewport = new IntersectionObserver(
			([entry]) => {
				visible = entry.isIntersecting;
				if (visible) start();
				else stop();
			},
			{ rootMargin: "200px" },
		);
		viewport.observe(canvas);

		resize();
		start();
		window.addEventListener("resize", onResize);
		document.addEventListener("visibilitychange", restart);
		reduced.addEventListener("change", restart);
		return () => {
			stop();
			layout.disconnect();
			viewport.disconnect();
			window.removeEventListener("resize", onResize);
			document.removeEventListener("visibilitychange", restart);
			reduced.removeEventListener("change", restart);
		};
	}, []);

	return <canvas ref={ref} className={className} />;
}
