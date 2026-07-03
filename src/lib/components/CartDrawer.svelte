<script lang="ts">
	import { cart, closeCart, removeLine, setQty, cartSubtotal, cartCount } from '$lib/stores/cart.svelte';
	import { browser } from '$app/environment';

	const yen = (n: number) => '¥' + new Intl.NumberFormat('ja-JP').format(n);

	// Lock body scroll while the drawer is open.
	$effect(() => {
		if (!browser) return;
		document.body.style.overflow = cart.open ? 'hidden' : '';
		return () => {
			document.body.style.overflow = '';
		};
	});
</script>

{#if cart.open}
	<div
		class="cart-backdrop"
		role="button"
		tabindex="-1"
		aria-label="Close cart"
		onclick={closeCart}
		onkeydown={(e) => e.key === 'Escape' && closeCart()}
	></div>
{/if}

<aside class="cart" class:open={cart.open} aria-label="Cart" aria-hidden={!cart.open}>
	<header class="cart-head">
		<p class="cart-title">Cart ({cartCount()})</p>
		<button type="button" class="cart-close" aria-label="Close" onclick={closeCart}>×</button>
	</header>

	{#if cart.items.length === 0}
		<div class="cart-empty">
			<p>カートは空です。</p>
			<a href="/products/shunrai-in-gunma" class="cart-empty-link" onclick={closeCart}>商品を見る →</a>
		</div>
	{:else}
		<div class="cart-lines">
			{#each cart.items as line (line.slug)}
				<div class="cart-line">
					<a href="/products/{line.slug}" class="cart-line-img" onclick={closeCart}>
						<img src={line.image} alt={line.name} />
					</a>
					<div class="cart-line-info">
						<p class="cart-line-name">{line.name}</p>
						<p class="cart-line-price">{yen(line.price)}</p>
						<div class="cart-line-bottom">
							<div class="qty">
								<button type="button" aria-label="Decrease" onclick={() => setQty(line.slug, line.qty - 1)}>−</button>
								<span>{line.qty}</span>
								<button type="button" aria-label="Increase" onclick={() => setQty(line.slug, line.qty + 1)}>+</button>
							</div>
							<button type="button" class="cart-remove" onclick={() => removeLine(line.slug)}>Remove</button>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<footer class="cart-foot">
			<div class="cart-subtotal">
				<span>Subtotal</span>
				<span>{yen(cartSubtotal())}</span>
			</div>
			<p class="cart-note">送料・税は次の画面で計算されます。</p>
			<a href="/checkout" class="cart-checkout" onclick={closeCart}>Checkout</a>
		</footer>
	{/if}
</aside>

<style>
	/* Click-away catcher — subtle page dim behind the popup. */
	.cart-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(20, 15, 6, 0.32);
		z-index: calc(var(--z-overlay) + 8);
		animation: cart-fade var(--duration-default) ease both;
	}

	@keyframes cart-fade {
		from {
			opacity: 0;
		}
	}

	/* Popup card anchored to the top-right, sized to its content. */
	.cart {
		position: fixed;
		top: 72px;
		right: var(--padding);
		width: min(380px, calc(100vw - var(--padding) * 2));
		max-height: calc(100svh - 72px - var(--padding));
		background: var(--c-bg);
		color: var(--c-text);
		z-index: calc(var(--z-overlay) + 9);
		border-radius: 24px;
		box-shadow: 0 24px 64px rgba(20, 15, 6, 0.18);
		display: flex;
		flex-direction: column;
		overflow: hidden;
		transform-origin: top right;
		opacity: 0;
		transform: translateY(-8px) scale(0.96);
		pointer-events: none;
		transition:
			opacity var(--duration-default) ease,
			transform var(--duration-default) var(--ease-out);
	}

	.cart.open {
		opacity: 1;
		transform: translateY(0) scale(1);
		pointer-events: auto;
	}

	@media (max-width: 540px) {
		.cart {
			top: 68px;
			left: var(--padding);
			right: var(--padding);
			width: auto;
			max-height: 440px;
			border-radius: 30px;
		}
	}

	.cart-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px var(--sp-5) 14px var(--sp-6);
		border-bottom: 1px solid var(--c-line);
	}

	.cart-title {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 14px;
		margin: 0;
	}

	.cart-close {
		appearance: none;
		background: none;
		border: none;
		font-size: 24px;
		line-height: 1;
		color: var(--c-text);
		cursor: pointer;
		padding: 0;
	}

	.cart-empty {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--sp-4);
		font-family: var(--font-ja);
		font-size: 13px;
	}

	.cart-empty-link {
		font-family: var(--font-en);
		font-size: 12px;
		color: var(--c-accent);
		text-decoration: none;
	}

	.cart-lines {
		flex: 1;
		overflow-y: auto;
		padding: var(--sp-5);
		display: flex;
		flex-direction: column;
		gap: var(--sp-5);
	}

	.cart-line {
		display: grid;
		grid-template-columns: 72px 1fr;
		gap: var(--sp-4);
	}

	.cart-line-img {
		display: block;
		width: 72px;
		height: 88px;
		overflow: hidden;
		background: var(--c-line);
	}

	.cart-line-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.cart-line-info {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.cart-line-name {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 13px;
		margin: 0;
	}

	.cart-line-price {
		font-family: var(--font-en);
		font-size: 12px;
		color: var(--c-mute);
		margin: 0;
	}

	.cart-line-bottom {
		margin-top: auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.qty {
		display: inline-flex;
		align-items: center;
		border: 1px solid var(--c-line);
		border-radius: 999px;
	}

	.qty button {
		appearance: none;
		background: none;
		border: none;
		width: 28px;
		height: 28px;
		font-size: 14px;
		cursor: pointer;
		color: var(--c-text);
	}

	.qty span {
		min-width: 22px;
		text-align: center;
		font-family: var(--font-en);
		font-size: 12px;
	}

	.cart-remove {
		appearance: none;
		background: none;
		border: none;
		font-family: var(--font-en);
		font-size: 11px;
		color: var(--c-mute);
		text-decoration: underline;
		text-underline-offset: 2px;
		cursor: pointer;
		padding: 0;
	}

	.cart-foot {
		border-top: 1px solid var(--c-line);
		padding: var(--sp-5);
	}

	.cart-subtotal {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 15px;
	}

	.cart-note {
		font-family: var(--font-ja);
		font-size: 11px;
		color: var(--c-mute);
		margin: var(--sp-2) 0 var(--sp-4);
	}

	.cart-checkout {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		padding: 16px;
		background: var(--c-accent);
		color: var(--c-white);
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 13px;
		text-decoration: none;
		border-radius: 999px;
		transition: background var(--duration-default) ease;
	}

	.cart-checkout:hover {
		background: var(--c-text);
	}
</style>
