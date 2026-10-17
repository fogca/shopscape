<!--
	Landscape (#landscape) — full-bleed cedar-forest photo hero. Rises over
	LandscapeStory's hand-off hold via a scrub-smoothed clip-path animation.
	Text fades in once the sheet has mostly settled into place.
	Photo: forest-1280/1500.webp (lush forest, Kirishima foothills).
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	// Rise geometry must match LandscapeStory's centred-card side inset.
	const RISE_INSET = 17.465;
	const RISE_SCALE = 1 - (RISE_INSET * 2) / 100;
	const RISE_RADIUS_PX = 16;
	const RISE_EASE = 'power2.inOut';
	// Photo is 116% tall so ±6% yPercent parallax never shows an edge.
	const PARALLAX_PERCENT = 6;

	let root = $state<HTMLElement>();
	let inner = $state<HTMLElement>();
	let content = $state<HTMLElement>();
	let frame = $state<HTMLElement>();
	let photo = $state<HTMLElement>();

	onMount(() => {
		if (!root || !inner || !content || !frame || !photo) return;
		gsap.registerPlugin(ScrollTrigger);
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		// Content starts hidden and slightly low; revealed after the sheet rises.
		gsap.set(content, { opacity: 0, y: 18, immediateRender: true });

		// Scrub-smoothed rise: clip-path narrows from card width to full-bleed.
		const rise = gsap.timeline({
			defaults: { ease: RISE_EASE },
			scrollTrigger: { trigger: root, start: 'top bottom', end: 'top top', scrub: 1.5 }
		});
		rise.fromTo(
			root,
			{ clipPath: `inset(0% ${RISE_INSET}% 0% ${RISE_INSET}% round ${RISE_RADIUS_PX}px)` },
			{ clipPath: 'inset(0% 0% 0% 0% round 0px)' },
			0
		);
		rise.fromTo(inner, { scale: RISE_SCALE }, { scale: 1 }, 0);

		// Text fades and rises in once the sheet has largely settled.
		const fade = gsap.to(content, {
			opacity: 1,
			y: 0,
			duration: 1.0,
			ease: 'power2.out',
			scrollTrigger: { trigger: root, start: 'top 40%', once: true }
		});

		// Slow drift: photo translates through its frame as the section scrolls.
		const drift = gsap.fromTo(
			photo,
			{ yPercent: -PARALLAX_PERCENT },
			{
				yPercent: PARALLAX_PERCENT,
				ease: 'none',
				scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 1.5 }
			}
		);

		return () => {
			for (const t of [rise, fade, drift]) {
				t.scrollTrigger?.kill();
				t.kill();
			}
		};
	});
</script>

<section id="landscape" class="land" bind:this={root} aria-labelledby="bl-land-title">
	<div class="inner" bind:this={inner}>
		<div class="bg-frame" bind:this={frame}>
			<img
				class="bg-photo"
				bind:this={photo}
				srcset="/images/blend/forest-1280.webp 1280w, /images/blend/forest-1500.webp 1500w"
				sizes="100vw"
				src="/images/blend/forest-1500.webp"
				alt="霧島山麓の杉林"
				width="1500"
				height="960"
				loading="lazy"
				decoding="async"
			/>
		</div>
		<div class="vignette" aria-hidden="true"></div>
		<div class="content" bind:this={content}>
			<div class="text-layout">
				<div class="left-col">
					<h2 class="en-title" id="bl-land-title">
						<span class="en-l1">Landscape</span>
						<span class="en-l2">& Timescape</span>
					</h2>
					<p class="jp-sub">肥沃な大地と時間が醸すウイスキー</p>
				</div>
				<div class="right-col">
					<p class="body-jp">
						霧島連山の麓には、何百年もの時間が積み重なった森が広がっています。火山が育てた肥沃な土、苔むした岩、地中を旅する水。その全てが、Scapeの仕込み水を生み出します。
					</p>
				</div>
			</div>
			<a class="page-link" href="/about/">www.scapewhisky.com/about/</a>
		</div>
	</div>
</section>

<style>
	/* Section: pulls up over LandscapeStory's 100svh hand-off hold. */
	.land {
		position: relative;
		z-index: 1;
		margin-top: -100svh;
		min-height: 100svh;
		overflow: clip;
		color: #fff;
	}

	/* Scaled from its top centre while the sheet rises (RISE_SCALE). */
	.inner {
		position: relative;
		min-height: 100svh;
		transform-origin: 50% 0;
	}

	/* Photo layer: fills the inner container via absolute inset. */
	.bg-frame {
		position: absolute;
		inset: 0;
		overflow: clip;
	}

	/* Oversized photo for parallax travel; top offset centres it at rest. */
	.bg-photo {
		position: absolute;
		left: 0;
		top: -8%;
		width: 100%;
		height: 116%;
		max-width: none;
		object-fit: cover;
		object-position: 50% 50%;
	}

	/* Gradient vignette: heaviest on the left (title) and bottom (link). */
	.vignette {
		position: absolute;
		inset: 0;
		background:
			linear-gradient(to right, rgba(12, 8, 4, 0.52) 0%, rgba(12, 8, 4, 0.18) 52%, transparent 72%),
			linear-gradient(to top, rgba(12, 8, 4, 0.38) 0%, transparent 44%);
		pointer-events: none;
	}

	/* Text overlay: sits above photo and vignette in stacking order. */
	.content {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-height: 100svh;
		padding: calc(var(--bl-header-top) + var(--bl-pill-h) + var(--sp-8)) var(--padding) var(--sp-9);
	}

	/* Two-column text grid: title left, body right. */
	.text-layout {
		flex: 1;
		display: grid;
		grid-template-columns: 5fr 7fr;
		column-gap: clamp(24px, 3vw, 56px);
		align-items: center;
	}

	.left-col {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
	}

	.en-title {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.06em;
	}

	/* Line 1: Arnet Black for visual weight. */
	.en-l1 {
		display: block;
		font-family: var(--font-en);
		font-size: clamp(40px, 5.2vw, 80px);
		font-weight: 900;
		line-height: 1;
		letter-spacing: 0;
	}

	/* Line 2: Arnet Regular for contrast with line 1. */
	.en-l2 {
		display: block;
		font-family: var(--font-en);
		font-size: clamp(40px, 5.2vw, 80px);
		font-weight: 400;
		line-height: 1.1;
		letter-spacing: 0;
	}

	.jp-sub {
		margin: 0;
		font-family: var(--font-ja);
		font-size: 13px;
		font-weight: 500;
		line-height: 1.7;
		letter-spacing: 0;
		opacity: 0.82;
	}

	.right-col {
		display: flex;
		align-items: center;
	}

	.body-jp {
		margin: 0;
		font-family: var(--font-ja);
		font-size: var(--bl-fs-body);
		font-weight: 500;
		line-height: var(--bl-lh-body);
		letter-spacing: 0;
		max-width: 26em;
		opacity: 0.92;
	}

	/* Subtle URL line anchored to the bottom-left. */
	.page-link {
		align-self: flex-start;
		font-family: var(--font-en);
		font-size: 11px;
		font-weight: 400;
		line-height: 1;
		letter-spacing: 0;
		color: rgba(255, 255, 255, 0.6);
		text-decoration: none;
		transition: color 0.3s ease;
	}

	.page-link:hover {
		color: #fff;
	}

	/* Phone: title at top-left, body stacks below. */
	@media (max-width: 767px) {
		.text-layout {
			grid-template-columns: 1fr;
			row-gap: var(--sp-7);
			align-content: center;
		}

		.right-col {
			align-items: flex-start;
		}

		.content {
			padding-top: calc(var(--bl-header-top) + var(--bl-pill-h) + var(--sp-6));
			padding-bottom: var(--sp-8);
		}

		.en-l1,
		.en-l2 {
			font-size: clamp(36px, 9.5vw, 52px);
		}
	}
</style>
