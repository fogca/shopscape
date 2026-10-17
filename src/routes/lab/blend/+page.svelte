<script lang="ts">
	// Blend — top page. Section order matters for ScrollTrigger: every trigger
	// above the pinned LandscapeStory must be created before the pin (Svelte
	// mounts siblings in order), and Landscape must sit directly after the story
	// to rise over its hand-off hold.
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import LandscapeStory from '$lib/components/LandscapeStory.svelte';
	import BottleScene from '$lib/variants/blend/bottle/BottleScene.svelte';
	import Opening from '$lib/variants/blend/sections/Opening.svelte';
	import About from '$lib/variants/blend/sections/About.svelte';
	import Landscape from '$lib/variants/blend/sections/Landscape.svelte';
	import CaskOwner from '$lib/variants/blend/sections/CaskOwner.svelte';
	import Distillery from '$lib/variants/blend/sections/Distillery.svelte';
	import Contact from '$lib/variants/blend/sections/Contact.svelte';
	import SeriesShelf from '$lib/variants/blend/product/SeriesShelf.svelte';
	import { arriveAtSection } from '$lib/variants/blend/nav';
	import arnetBlack from '$lib/variants/oro/fonts/Arnet-Black.woff2?url';

	// LandscapeStory: snap its host to the pixel grid before every
	// ScrollTrigger measurement, so the pin edge never anti-aliases.
	const MIN_FRACTION_PX = 0.01;

	let storyHost = $state<HTMLElement>();

	function snapStoryToPixel() {
		const host = storyHost;
		if (!host) return;
		host.style.paddingTop = '';
		const top = host.getBoundingClientRect().top + window.scrollY;
		const fraction = top - Math.floor(top);
		host.style.paddingTop = fraction > MIN_FRACTION_PX ? `${1 - fraction}px` : '';
	}

	/** Resolves after the next two frames: layout and the pins' first pass have run. */
	const afterTwoFrames = () =>
		new Promise<void>((resolve) =>
			requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
		);

	// Arriving with a #hash (e.g. from the products page): jump to the section
	// once fonts are in and the page has been measured.
	afterNavigate(() => {
		const id = decodeURIComponent(location.hash.slice(1));
		if (!id) return;
		const { pathname } = location;
		const fontsReady = document.fonts?.ready ?? Promise.resolve();
		fontsReady.then(afterTwoFrames).then(() => {
			const moved =
				location.pathname !== pathname || decodeURIComponent(location.hash.slice(1)) !== id;
			if (!moved) arriveAtSection(id);
		});
	});

	onMount(() => {
		const host = storyHost;
		if (!host) return;
		gsap.registerPlugin(ScrollTrigger);
		ScrollTrigger.addEventListener('refreshInit', snapStoryToPixel);
		ScrollTrigger.refresh();
		return () => {
			ScrollTrigger.removeEventListener('refreshInit', snapStoryToPixel);
		};
	});
</script>

<svelte:head>
	<!-- LandscapeStory headings are set in Arnet Black. -->
	<link rel="preload" as="font" type="font/woff2" href={arnetBlack} crossorigin="anonymous" />
</svelte:head>

<!-- Full-bleed wrapper: cancels <main>'s side padding once, here.
     Individual sections add back padding-inline: var(--padding) as needed. -->
<div class="bl-top">
	<!-- 1. Opening — production animation, client-approved -->
	<Opening />

	<!-- 2. About — concept + scroll-scrubbed ticker -->
	<About />

	<!-- 3. BottleScene — built by the bottle agent; must have id="product" -->
	<BottleScene />

	<!-- 4. SeriesShelf — product series cards, continues 02 Product into the same cream ground -->
	<SeriesShelf />

	<!-- 5. LandscapeStory — client-approved, untouched, semi-transparent map regions intact -->
	<div class="ls-host" bind:this={storyHost}>
		<LandscapeStory />
	</div>

	<!-- 6. Landscape — rises over the story's hand-off hold -->
	<Landscape />

	<!-- 7. CaskOwner — full-bleed barrel-cellar photo hero -->
	<CaskOwner />

	<!-- 8. Distillery — full-bleed Mt Kirishima dusk photo hero -->
	<Distillery />

	<!-- 9. Contact — sand ground, topic pills, orange CTA -->
	<Contact />
</div>

<style>
	/* Full-bleed: cancel <main>'s side padding once for this page. */
	.bl-top {
		margin-inline: calc(var(--padding) * -1);
	}

	/* LandscapeStory cancels a padded parent itself (.ls-bleed), so give it
	   one back; isolation keeps its z-indexed layers below the rising
	   Landscape sheet. */
	.ls-host {
		position: relative;
		z-index: 0;
		isolation: isolate;
		padding-inline: var(--padding);
	}

	/* ── LandscapeStory — blend direction overrides ──────────────────────────
	   The component is client-approved; only CSS is touched here.
	   Technique mirrors src/routes/lab/oro/+page.svelte. */

	/* Light stage background: no dark-ground hairline at the section edge. */
	.bl-top .ls-host :global(.ls-stage) {
		background: var(--c-white);
	}

	/* Brand type: remove default uppercase transform and tight tracking. */
	.bl-top .ls-host :global(.ls-heading),
	.bl-top .ls-host :global(.ls-title) {
		letter-spacing: 0;
		text-transform: none;
	}

	/* Heading appears on a light background → brand ink. */
	.bl-top .ls-host :global(.ls-heading) {
		color: var(--bl-ink);
	}

	/* Title is set over the full-bleed dark photo → white. */
	.bl-top .ls-host :global(.ls-title) {
		color: var(--c-white);
	}

	/* Body-size copy uses blend tokens. */
	.bl-top .ls-host :global(.ls-lead),
	.bl-top .ls-host :global(.ls-body) {
		font-size: var(--bl-fs-body);
		line-height: var(--bl-lh-body);
		letter-spacing: 0;
	}

	/* ── Phone (≤767px): fill the empty lower-half with a large barley image ─ */
	@media (max-width: 767px) {
		/* Pull intro up to reduce top whitespace. */
		.bl-top .ls-host :global(.ls-intro) {
			top: 8vh;
			padding: 0 var(--padding);
		}

		/* Slightly larger heading for better visual weight. */
		.bl-top .ls-host :global(.ls-heading) {
			font-size: 13vw;
		}

		/* Line 2: slot (image) stacks above "the landscape" text.
		   This converts the tiny inline thumbnail into a real image block. */
		.bl-top .ls-host :global(.ls-hl-2) {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			white-space: nowrap;
		}

		/* Barley slot: full-width 16:9 image anchor.
		   JS reads this rect to know where the barley card starts. */
		.bl-top .ls-host :global(.ls-slot) {
			display: block;
			width: 100%;
			/* 16:9 of the intro's available width. */
			height: calc((100vw - 2 * 18px) * 9 / 16);
			margin: 0 0 0.5em;
		}

		/* Remove the indent that assumed the slot was inline. */
		.bl-top .ls-host :global(.ls-hl-3) {
			padding-left: 0;
		}

		/* Lead: slightly larger than the component's 14px default. */
		.bl-top .ls-host :global(.ls-lead) {
			font-size: 15px;
			margin-top: 4vh;
		}
	}
</style>
