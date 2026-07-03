<script lang="ts">
	import { products } from '$lib/data/products';

	const yen = (n: number) => new Intl.NumberFormat('ja-JP').format(n);
</script>

<svelte:head>
	<title>Products — Scape Whisky</title>
	<meta
		name="description"
		content="Scape Whisky の商品一覧。シングルファームシリーズのボトルをご購入いただけます。"
	/>
</svelte:head>

<div class="listing">
	<header class="listing-head">
		<p class="listing-eyebrow">Online store</p>
		<h1 class="listing-title">products</h1>
		<p class="listing-count">{products.length} items</p>
	</header>

	<div class="listing-grid">
		{#each products as p (p.slug)}
			<a class="item" href="/products/{p.slug}">
				<div class="item-img">
					<img src={p.image} alt={p.name} loading="lazy" />
				</div>
				<div class="item-meta">
					<p class="item-eyebrow">{p.category}</p>
					<div class="item-row">
						<h2 class="item-name">{p.name}</h2>
						<p class="item-price">¥{yen(p.price)}</p>
					</div>
					<p class="item-region">{p.regionJa}</p>
				</div>
			</a>
		{/each}
	</div>
</div>

<style>
	.listing {
		padding-top: 140px;
		padding-bottom: var(--sp-12);
		max-width: 980px;
		margin: 0 auto;
	}

	.listing-head {
		display: flex;
		flex-direction: column;
		gap: var(--sp-3);
		margin-bottom: var(--sp-9);
	}

	.listing-eyebrow {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 12px;
		color: var(--c-accent);
		margin: 0;
	}

	.listing-title {
		font-family: var(--font-en);
		font-weight: 900;
		font-size: clamp(36px, 5vw, 56px);
		line-height: 1.1;
		letter-spacing: 0;
		color: var(--c-text);
		margin: 0;
	}

	.listing-count {
		font-family: var(--font-en);
		font-weight: 400;
		font-size: 12px;
		color: var(--c-mute);
		margin: 0;
	}

	.listing-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: var(--sp-6) var(--sp-5);
	}

	@media (max-width: 640px) {
		.listing-grid {
			grid-template-columns: 1fr;
		}
	}

	.item {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
		text-decoration: none;
		color: var(--c-text);
	}

	.item-img {
		aspect-ratio: 4 / 5;
		overflow: hidden;
		background: rgba(74, 38, 19, 0.04);
	}

	.item-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.7s var(--ease-out);
	}

	.item:hover .item-img img {
		transform: scale(1.04);
	}

	.item-meta {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.item-eyebrow {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 10px;
		letter-spacing: 0.5px;
		text-transform: uppercase;
		color: var(--c-mute);
		margin: 0;
	}

	.item-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--sp-4);
	}

	.item-name {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 15px;
		margin: 0;
	}

	.item-price {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 13px;
		margin: 0;
	}

	.item-region {
		font-family: var(--font-ja);
		font-weight: 400;
		font-size: 11.5px;
		color: var(--c-mute);
		margin: 0;
	}
</style>
