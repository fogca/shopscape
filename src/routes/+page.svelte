<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Wordmark from '$lib/components/Wordmark.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { products } from '$lib/data/products';
	import { lockScroll, unlockScroll } from '$lib/scroll';

	const yen = (n: number) => new Intl.NumberFormat('ja-JP').format(n);

	let wordmark: HTMLDivElement;
	let taglineTop: HTMLParagraphElement;
	let taglineBottom: HTMLParagraphElement;
	let imageFrame: HTMLDivElement;
	let panelForest: HTMLDivElement;
	let panelOrange: HTMLDivElement;
	let panelImage: HTMLImageElement;

	onMount(() => {
		if (!browser) return;

		// Force scroll to top before locking — incoming nav may preserve previous scroll Y.
		// (scrollRestoration is kept 'manual' globally in +layout.svelte.)
		window.scrollTo(0, 0);
		document.body.style.overflow = 'hidden';
		document.documentElement.style.overflow = 'hidden';
		// Stop Lenis smooth-scroll and snap to top (overflow:hidden alone won't stop it)
		lockScroll();

		gsap.set([wordmark, taglineTop, taglineBottom, imageFrame], { opacity: 0 });
		gsap.set([panelOrange, panelImage], { opacity: 0 });
		gsap.set(panelForest, { opacity: 1 });
		gsap.set(imageFrame, { width: '75vw', height: '75vh' });

		const tl = gsap.timeline({
			defaults: { ease: 'power2.out' },
			onComplete: () => {
				document.body.style.overflow = '';
				document.documentElement.style.overflow = '';
				unlockScroll();
				requestAnimationFrame(() => ScrollTrigger.refresh());
			}
		});

		// Phase 1 — orange wordmark fades in (rotated 90deg in center)
		tl.to(wordmark, { opacity: 1, duration: 0.8 });

		// Phase 3 — forest-green panel fades in at 75vw/75vh; wordmark stays orange on green
		tl.to(imageFrame, { opacity: 1, duration: 1.3 }, '+=0.3');

		// Phase 4 — cross-fade green → orange; wordmark turns white at the same moment
		tl.to(panelForest, { opacity: 0, duration: 0.7 }, '+=0.6');
		tl.to(panelOrange, { opacity: 1, duration: 0.7 }, '<');
		tl.to(wordmark, { color: '#FFF1DC', duration: 0.7, ease: 'power1.inOut' }, '<');

		// Phase 5 — cross-fade orange → product image; wordmark stays white
		tl.to(panelOrange, { opacity: 0, duration: 0.7 }, '+=0.6');
		tl.to(panelImage, { opacity: 1, duration: 0.7 }, '<');

		// Phase 6 — smoothly expand panel to 100vw/100vh
		tl.to(
			imageFrame,
			{
				width: '100vw',
				height: '100vh',
				duration: 2.0,
				ease: 'power3.inOut'
			},
			'+=0.6'
		);

		// Phase 2 (delayed) — taglines fade in AFTER the image fills the screen
		tl.to([taglineTop, taglineBottom], { opacity: 1, duration: 0.9, stagger: 0.15 }, '+=0.2');

		// ─── Fade-up reveals for content blocks ───
		// IntersectionObserver + CSS classes, not ScrollTrigger: ScrollTrigger
		// raced with the intro's refresh in some environments and left items
		// stuck at opacity:0. JS only toggles classes; CSS owns the motion, and
		// the fallback timer guarantees content is never left hidden.
		const revealBlocks = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
		let revealIO: IntersectionObserver | null = null;
		let revealFallback: ReturnType<typeof setTimeout> | undefined;
		if (revealBlocks.length) {
			revealBlocks.forEach((el) => el.classList.add('is-revealing'));
			revealIO = new IntersectionObserver(
				(entries) => {
					entries.forEach((entry) => {
						if (entry.isIntersecting) {
							entry.target.classList.add('is-revealed');
							revealIO?.unobserve(entry.target);
						}
					});
				},
				{ rootMargin: '0px 0px -12% 0px', threshold: 0 }
			);
			revealBlocks.forEach((el) => revealIO!.observe(el));
			// Safety net — reveal everything after the intro window even if IO never fires.
			revealFallback = setTimeout(() => {
				revealBlocks.forEach((el) => el.classList.add('is-revealed'));
				revealIO?.disconnect();
			}, 12000);
		}

		return () => {
			document.body.style.overflow = '';
			document.documentElement.style.overflow = '';
			unlockScroll();
			tl.kill();
			revealIO?.disconnect();
			if (revealFallback) clearTimeout(revealFallback);
		};
	});
</script>

<!-- ─────────────────────────────────────────────────────
     HERO — opening animation that settles into the static state
     ───────────────────────────────────────────────────── -->
<section id="top" class="hero">
	<!-- white curtain sits at the back; covered by image after expansion -->
	<div class="hero-curtain"></div>

	<div class="hero-image-frame" bind:this={imageFrame}>
		<div class="hero-panel panel-forest" bind:this={panelForest}></div>
		<div class="hero-panel panel-orange" bind:this={panelOrange}></div>
		<img
			class="hero-panel panel-image"
			src="/images/scape_product.webp"
			alt="Scape whisky bottles"
			bind:this={panelImage}
		/>
	</div>

	<p class="hero-tagline hero-tagline-top" bind:this={taglineTop}>
		Distilled in Miyazaki, Japan
	</p>

	<div class="hero-wordmark" bind:this={wordmark} aria-label="Scape">
		<Wordmark />
	</div>

	<p class="hero-tagline hero-tagline-bottom" bind:this={taglineBottom}>
		Japanese scape whisky<br />composed in harmony
	</p>
</section>

<!-- ─────────────────────────────────────────────────────
     ABOUT — concept copy + marquee statement
     ───────────────────────────────────────────────────── -->
<section id="about" class="concept">
	<div class="concept-text" data-reveal>
		<p class="concept-body bold">
			「Scape（スケープ）」は、日本の風土と、音や時間、そして職人の手仕事<br />——そのすべての気配を、一本に宿すジャパニーズウイスキー。
		</p>
		<p class="concept-body bold">
			原料となる大麦はすべて日本のもの。<br />
			北の大地で育ったものも、南の風を受けたものも、山々に囲まれて育ったものも、<br />
			それぞれの土地の気配を静かにまとっている。
		</p>
		<p class="concept-body bold">
			土地が変われば、個性が変わる。その発見が、この一本になる。<br />
			これは、日本の気配を旅すること。
		</p>
		<p class="concept-body bold">
			つくる私たちも、飲むあなたも、まだ見ぬ景色へ。
		</p>
	</div>

	<h2 class="statement" aria-label="we distill the landscape of Japan">
		<div class="marquee" aria-hidden="true">
			<div class="marquee-track">
				<span class="marquee-item">we distill the landscape of Japan&nbsp;·&nbsp;</span>
				<span class="marquee-item">we distill the landscape of Japan&nbsp;·&nbsp;</span>
				<span class="marquee-item">we distill the landscape of Japan&nbsp;·&nbsp;</span>
				<span class="marquee-item">we distill the landscape of Japan&nbsp;·&nbsp;</span>
			</div>
		</div>
	</h2>
</section>

<!-- ─────────────────────────────────────────────────────
     PRODUCT — single farm series + product cards
     ───────────────────────────────────────────────────── -->
<section id="product" class="shop">
	<div class="shop-head" data-reveal>
		<p class="shop-eyebrow">Product</p>
		<h2 class="shop-title">single farm series</h2>
		<p class="shop-lead">
			その地域で生まれる大麦だけを蒸留する試み。日本全国を周り、土地の個性をそのまま一本に。第一弾は、群馬県から。
		</p>
	</div>

	<div class="shop-grid" data-reveal>
		{#each products as p (p.slug)}
			<a class="shop-card" href="/products/{p.slug}">
				<div class="shop-card-img">
					<img src={p.image} alt={p.name} loading="lazy" />
				</div>
				<div class="shop-card-meta">
					<div class="shop-card-row">
						<p class="shop-card-name">{p.name}</p>
						<p class="shop-card-price">¥{yen(p.price)}</p>
					</div>
					<p class="shop-card-region">{p.regionJa}</p>
				</div>
			</a>
		{/each}
	</div>

	<a class="shop-all" href="/products">all products →</a>
</section>

<!-- ─────────────────────────────────────────────────────
     STORY — full-bleed image sections with overlaid text
     ───────────────────────────────────────────────────── -->
<section class="story" id="landscape">
	<img class="story-bg" src="/images/Kirishima.jpg" alt="" />
	<div class="story-veil"></div>
	<div class="story-inner" data-reveal>
		<p class="story-eyebrow">Landscape</p>
		<p class="story-lead">霧島山</p>
		<p class="story-body">
			霧島連山の麓には、何百年もの時間が積み重なった森が広がっています。火山が育てた肥沃な土、苔むした岩、地中を旅する水。その全てが、Scapeの仕込み水を生み出します。
		</p>
	</div>
</section>

<section class="story" id="cask-owner">
	<img class="story-bg" src="/images/distillery-still.jpg" alt="" />
	<div class="story-veil"></div>
	<div class="story-inner" data-reveal>
		<p class="story-eyebrow">Cask Owner</p>
		<p class="story-lead">一樽から、<br />風景を手にする。</p>
		<p class="story-body">
			蒸留したての原酒を樽に詰め、熟成のときを共に過ごす。気候と時間が、あなただけのウイスキーを育てていきます。完成までの数年間、樽の状態は定期的にご報告。仕上げのブレンドや瓶詰本数も、ご相談いただけます。
		</p>
		<a class="story-link" href="/cask-owner">view the program →</a>
	</div>
</section>

<section class="story" id="distillery">
	<img class="story-bg" src="/images/gallery-maturation.jpg" alt="" />
	<div class="story-veil"></div>
	<div class="story-inner" data-reveal>
		<p class="story-eyebrow">Distillery</p>
		<p class="story-lead">宮崎・都城の、<br />小さな蒸留所。</p>
		<p class="story-body">
			霧島山系の懐に佇む小さな蒸留所で、私たちはウイスキーをつくっています。九州南部の温暖な気候、火山性の土壌、山々から湧き出る伏流水。土地そのものが、ここでしか生まれない味を育てます。仕込みから蒸留、樽詰めまで、すべて手仕事でひと樽ずつ。
		</p>
	</div>
</section>

<!-- ─────────────────────────────────────────────────────
     INSTAGRAM — asymmetric gallery + handle
     ───────────────────────────────────────────────────── -->
<section id="instagram" class="ig">
	<div class="ig-head" data-reveal>
		<p class="ig-eyebrow">Instagram</p>
		<a
			class="ig-handle"
			href="https://www.instagram.com/scapewhisky/"
			target="_blank"
			rel="noopener noreferrer">@scapewhisky →</a
		>
	</div>
	<div class="ig-grid" data-reveal>
		<figure class="ig-item ig-1">
			<img src="/images/story-barley.jpg" alt="Barley field" loading="lazy" />
		</figure>
		<figure class="ig-item ig-2">
			<img src="/images/gallery-pouring.jpg" alt="Pouring whisky" loading="lazy" />
		</figure>
		<figure class="ig-item ig-3">
			<img src="/images/hero-bottle.jpg" alt="Scape bottle in the landscape" loading="lazy" />
		</figure>
		<figure class="ig-item ig-4">
			<img src="/images/landscape-miyazaki.jpg" alt="Miyazaki forest" loading="lazy" />
		</figure>
	</div>
</section>

<!-- ─────────────────────────────────────────────────────
     CONTACT — orange bg
     ───────────────────────────────────────────────────── -->
<section id="contact" class="contact-section">
	<div class="contact-inner" data-reveal>
		<p class="contact-eyebrow">Contact</p>
		<h2 class="contact-title">toward an<br />unseen landscape.</h2>
		<p class="contact-body">
			プロダクトのご購入・カスクオーナーシップ、<br />取材やコラボレーションのご相談はこちらから。
		</p>
		<a href="mailto:info@scapewhisky.com" class="contact-link">info@scapewhisky.com →</a>
	</div>
</section>

<Footer />

<style>
	/* ───── Fade-up reveal (JS toggles .is-revealing → .is-revealed) ───── */
	[data-reveal].is-revealing > :global(*) {
		opacity: 0;
		transform: translateY(28px);
		transition:
			opacity 0.9s ease,
			transform 0.9s ease;
	}

	[data-reveal].is-revealing.is-revealed > :global(*) {
		opacity: 1;
		transform: none;
	}

	[data-reveal].is-revealing > :global(*:nth-child(2)) {
		transition-delay: 0.1s;
	}
	[data-reveal].is-revealing > :global(*:nth-child(3)) {
		transition-delay: 0.2s;
	}
	[data-reveal].is-revealing > :global(*:nth-child(4)) {
		transition-delay: 0.3s;
	}
	[data-reveal].is-revealing > :global(*:nth-child(5)) {
		transition-delay: 0.4s;
	}

	@media (prefers-reduced-motion: reduce) {
		[data-reveal].is-revealing > :global(*) {
			opacity: 1;
			transform: none;
			transition: none;
		}
	}

	/* ───── HERO ───── */
	.hero {
		position: relative;
		height: 100vh;
		margin-left: calc(var(--padding) * -1);
		margin-right: calc(var(--padding) * -1);
		overflow: hidden;
		color: var(--c-white);
	}

	/* White background — sits behind everything; covered by 100vw image after expansion */
	.hero-curtain {
		position: absolute;
		inset: 0;
		background: var(--c-bg);
		z-index: 0;
	}

	/* Brand-color panel — animated from 75vw/75vh to 100vw/100vh; stacks 3 color layers */
	.hero-image-frame {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		overflow: hidden;
		z-index: 1;
	}

	.hero-panel {
		position: absolute;
		inset: 0;
	}

	.panel-forest {
		background: #00320b;
	}

	.panel-orange {
		background: var(--c-accent);
	}

	.panel-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	@media (max-width: 768px) {
		.panel-image {
			/* Keep both bottles in frame on narrow screens */
			object-position: 48% 50%;
		}
	}

	.hero-wordmark {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		color: var(--c-accent);
		line-height: 0;
		width: 220px;
		height: 220px;
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 3;
	}

	.hero-wordmark :global(svg) {
		height: 54px;
		width: auto;
		/* P descender shifts visual mass; nudge left to optically center */
		transform: translateX(-5px) rotate(90deg);
		transform-origin: center;
	}

	.hero-tagline {
		position: absolute;
		left: 50%;
		transform: translateX(-50%);
		z-index: 4;
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 11px;
		letter-spacing: 0;
		white-space: nowrap;
		/* Taglines sit over the hero image — ivory */
		color: var(--c-white);
	}

	.hero-tagline-top {
		top: 28px;
	}

	.hero-tagline-bottom {
		bottom: 28px;
		text-align: center;
		white-space: normal;
	}

	/* ───── ABOUT ───── */
	.concept {
		padding-top: var(--sp-11);
		padding-bottom: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--sp-10);
	}

	@media (max-width: 540px) {
		.concept {
			gap: var(--sp-9);
		}
	}

	.concept-text {
		width: 80%;
		display: flex;
		flex-direction: column;
		gap: var(--sp-5);
	}

	@media (min-width: 1024px) {
		.concept-text {
			width: 50%;
		}
	}

	.concept-body {
		font-family: var(--font-ja);
		font-size: 12.5px;
		line-height: 1.85;
		letter-spacing: 0;
		color: var(--c-text);
		text-align: center;
	}

	/* PC keeps the authored line breaks; SP lets the text flow naturally. */
	@media (max-width: 768px) {
		.concept-body br {
			display: none;
		}
	}

	.statement {
		width: 100vw;
		margin-left: calc(var(--padding) * -1);
		margin-right: calc(var(--padding) * -1);
		overflow: hidden;
	}

	.marquee {
		width: 100%;
		overflow: hidden;
		display: block;
	}

	.marquee-track {
		display: inline-flex;
		white-space: nowrap;
		animation: marquee-scroll 80s linear infinite;
		will-change: transform;
	}

	.marquee-item {
		display: inline-block;
		font-family: var(--font-en);
		font-weight: 900;
		font-size: 72px;
		line-height: 1.1;
		color: var(--c-accent);
		letter-spacing: 0;
		flex-shrink: 0;
	}

	@keyframes marquee-scroll {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(-50%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.marquee-track {
			animation: none;
		}
	}

	/* ───── PRODUCT ───── */
	.shop {
		padding: var(--sp-12) 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--sp-9);
	}

	.shop-head {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--sp-4);
		text-align: center;
	}

	.shop-eyebrow {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 12px;
		color: var(--c-accent);
		margin: 0;
	}

	.shop-title {
		font-family: var(--font-en);
		font-weight: 900;
		font-size: clamp(32px, 5vw, 56px);
		line-height: 1.1;
		letter-spacing: 0;
		color: var(--c-text);
		margin: 0;
	}

	.shop-lead {
		font-family: var(--font-ja);
		font-weight: 500;
		font-size: 12.5px;
		line-height: 1.85;
		color: var(--c-text);
		max-width: 560px;
		margin: 0;
	}

	.shop-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: var(--sp-5);
		width: 100%;
		max-width: 980px;
	}

	@media (max-width: 640px) {
		.shop-grid {
			grid-template-columns: 1fr;
		}
	}

	.shop-card {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
		text-decoration: none;
		color: var(--c-text);
	}

	.shop-card-img {
		aspect-ratio: 4 / 5;
		overflow: hidden;
		background: rgba(74, 38, 19, 0.04);
	}

	.shop-card-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.7s var(--ease-out);
	}

	.shop-card:hover .shop-card-img img {
		transform: scale(1.04);
	}

	.shop-card-meta {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.shop-card-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--sp-4);
	}

	.shop-card-name {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 14px;
		margin: 0;
	}

	.shop-card-price {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 13px;
		margin: 0;
	}

	.shop-card-region {
		font-family: var(--font-ja);
		font-weight: 400;
		font-size: 11.5px;
		color: var(--c-mute);
		margin: 0;
	}

	.shop-all {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 13px;
		color: var(--c-accent);
		text-decoration: none;
		border-bottom: 1px solid currentColor;
		padding-bottom: 3px;
		transition: opacity var(--duration-default) ease;
	}

	.shop-all:hover {
		opacity: 0.7;
	}

	/* ───── STORY (full-bleed image + overlaid text) ───── */
	.story {
		position: relative;
		height: 100vh;
		min-height: 560px;
		margin-left: calc(var(--padding) * -1);
		margin-right: calc(var(--padding) * -1);
		overflow: hidden;
		display: flex;
		align-items: center;
		color: var(--c-white);
	}

	.story-bg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		/* Mood the photo down a touch so white text reads — grading, not an overlay band */
		filter: brightness(0.66) saturate(1.04);
	}

	/* No visible scrim — kept only as a hook (intentionally empty) */
	.story-veil {
		display: none;
	}

	.story-inner {
		position: relative;
		z-index: 1;
		padding: var(--padding);
		width: 75%;
		max-width: 760px;
		text-shadow: 0 1px 28px rgba(0, 0, 0, 0.35);
	}

	.story-eyebrow {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 12px;
		letter-spacing: 0;
		color: var(--c-white);
		opacity: 0.85;
		margin: 0 0 var(--sp-4);
	}

	.story-lead {
		font-family: var(--font-ja);
		font-weight: 700;
		font-size: clamp(20px, 2.8vw, 30px);
		line-height: 1.5;
		color: var(--c-white);
		margin: 0;
	}

	.story-body {
		font-family: var(--font-ja);
		font-weight: 500;
		font-size: clamp(13px, 1.5vw, 15px);
		line-height: 1.95;
		color: var(--c-white);
		opacity: 0.9;
		margin: var(--sp-4) 0 0;
	}

	.story-link {
		display: inline-block;
		margin-top: var(--sp-5);
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 13px;
		color: var(--c-white);
		text-decoration: none;
		border-bottom: 1px solid rgba(255, 241, 220, 0.5);
		padding-bottom: 3px;
		transition: border-color var(--duration-default) ease;
	}

	.story-link:hover {
		border-bottom-color: var(--c-white);
	}

	@media (max-width: 540px) {
		.story-lead {
			font-size: 19px;
		}
		.story-body {
			font-size: 13px;
		}
	}

	/* ───── INSTAGRAM ───── */
	.ig {
		padding: var(--sp-12) 0 var(--sp-11);
	}

	.ig-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--sp-5);
		margin-bottom: var(--sp-8);
	}

	.ig-eyebrow {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 12px;
		color: var(--c-accent);
		margin: 0;
	}

	.ig-handle {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 14px;
		color: var(--c-text);
		text-decoration: none;
		transition: opacity var(--duration-default) ease;
	}

	.ig-handle:hover {
		opacity: 0.6;
	}

	.ig-grid {
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		gap: var(--sp-6);
		align-items: start;
	}

	.ig-item {
		margin: 0;
	}

	.ig-item img {
		width: 100%;
		height: auto;
		object-fit: cover;
		display: block;
	}

	.ig-1 {
		grid-column: 1 / 7;
	}

	.ig-2 {
		grid-column: 8 / 12;
		margin-top: var(--sp-10);
	}

	.ig-3 {
		grid-column: 2 / 6;
		margin-top: var(--sp-7);
	}

	.ig-4 {
		grid-column: 6 / 12;
		margin-top: var(--sp-5);
	}

	@media (max-width: 768px) {
		.ig-grid {
			grid-template-columns: repeat(6, 1fr);
			gap: var(--sp-5);
		}

		.ig-1 {
			grid-column: 1 / 6;
		}
		.ig-2 {
			grid-column: 2 / 7;
			margin-top: var(--sp-6);
		}
		.ig-3 {
			grid-column: 1 / 4;
			margin-top: var(--sp-5);
		}
		.ig-4 {
			grid-column: 2 / 7;
			margin-top: var(--sp-4);
		}
	}

	/* ───── CONTACT ───── */
	.contact-section {
		background: var(--c-accent);
		color: var(--c-white);
		margin-left: calc(var(--padding) * -1);
		margin-right: calc(var(--padding) * -1);
		padding: var(--sp-12) var(--padding);
	}

	.contact-inner {
		max-width: var(--max-width);
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: var(--sp-5);
		align-items: flex-start;
	}

	.contact-eyebrow {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 12px;
		color: var(--c-white);
		margin: 0;
	}

	.contact-title {
		font-family: var(--font-en);
		font-weight: 900;
		font-size: clamp(36px, 6vw, 72px);
		line-height: 1.1;
		letter-spacing: 0;
		color: var(--c-white);
		margin: 0;
	}

	.contact-body {
		font-family: var(--font-ja);
		font-weight: 500;
		font-size: 13px;
		line-height: 1.9;
		color: rgba(255, 241, 220, 0.92);
		margin: 0;
	}

	@media (max-width: 768px) {
		.contact-body br {
			display: none;
		}
	}

	.contact-link {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: clamp(18px, 2vw, 24px);
		color: var(--c-white);
		text-decoration: underline;
		text-underline-offset: 6px;
		margin-top: var(--sp-5);
		transition: opacity var(--duration-default) ease;
	}

	.contact-link:hover {
		opacity: 0.7;
	}
</style>
