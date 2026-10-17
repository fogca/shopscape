<!--
	Distillery (#distillery) — full-bleed Mt Kirishima dusk photo hero. Simple
	photo parallax and a fade-in reveal when the section enters the viewport.
	Photo: kirishima-dusk-1280/2000.webp (Mt Kirishima at dusk).
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	// Photo is 116% tall so ±6% yPercent parallax never reveals an edge.
	const PARALLAX_PERCENT = 6;

	let root = $state<HTMLElement>();
	let content = $state<HTMLElement>();
	let frame = $state<HTMLElement>();
	let photo = $state<HTMLElement>();

	onMount(() => {
		if (!root || !content || !frame || !photo) return;
		gsap.registerPlugin(ScrollTrigger);
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		// Content starts hidden and slightly low; fades in on entry.
		gsap.set(content, { opacity: 0, y: 18, immediateRender: true });

		const fade = gsap.to(content, {
			opacity: 1,
			y: 0,
			duration: 1.0,
			ease: 'power2.out',
			scrollTrigger: { trigger: root, start: 'top 60%', once: true }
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
			for (const t of [fade, drift]) {
				t.scrollTrigger?.kill();
				t.kill();
			}
		};
	});
</script>

<section id="distillery" class="dist" bind:this={root} aria-labelledby="bl-distillery-title">
	<div class="bg-frame" bind:this={frame}>
		<img
			class="bg-photo"
			bind:this={photo}
			srcset="/images/blend/kirishima-dusk-1280.webp 1280w, /images/blend/kirishima-dusk-2000.webp 2000w"
			sizes="100vw"
			src="/images/blend/kirishima-dusk-2000.webp"
			alt="夕暮れの霧島山"
			width="2000"
			height="1333"
			loading="lazy"
			decoding="async"
		/>
	</div>
	<div class="vignette" aria-hidden="true"></div>
	<div class="content" bind:this={content}>
		<div class="text-layout">
			<div class="left-col">
				<h2 class="en-title" id="bl-distillery-title">
					<span class="en-l1">Miyakonojo</span>
					<span class="en-l2">Distillery</span>
				</h2>
				<p class="jp-sub">宮崎・都城の、小さな蒸留所。</p>
			</div>
			<div class="right-col">
				<p class="body-jp">
					霧島山系の懐に佇む小さな蒸留所で、私たちはウイスキーをつくっています。九州南部の温暖な気候、火山性の土壌、山々から湧き出る伏流水。土地そのものが、ここでしか生まれない味を育てます。仕込みから蒸留、樽詰めまで、すべて手仕事でひと樽ずつ。
				</p>
			</div>
		</div>
		<a class="page-link" href="/about/">www.scapewhisky.com/about/</a>
	</div>
</section>

<style>
	.dist {
		position: relative;
		min-height: 100svh;
		overflow: clip;
		color: #fff;
	}

	/* Photo layer: absolute fill behind all content. */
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
		object-position: 50% 60%;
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

	/* Text overlay: above photo and vignette. */
	.content {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-height: 100svh;
		padding: calc(var(--bl-header-top) + var(--bl-pill-h) + var(--sp-8)) var(--padding) var(--sp-9);
	}

	/* Two-column layout: title left, body right. */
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

	/* Subtle URL line at the bottom-left. */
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
