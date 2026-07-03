<script lang="ts">
	import { cart, cartSubtotal, setQty, removeLine, clearCart } from '$lib/stores/cart.svelte';

	const yen = (n: number) => '¥' + new Intl.NumberFormat('ja-JP').format(n);

	// Free shipping over ¥30,000, otherwise flat ¥800.
	const FREE_SHIP_THRESHOLD = 30000;
	const FLAT_SHIPPING = 800;

	const shipping = $derived(
		cart.items.length === 0 || cartSubtotal() >= FREE_SHIP_THRESHOLD ? 0 : FLAT_SHIPPING
	);
	const total = $derived(cartSubtotal() + shipping);

	let placed = $state(false);

	function placeOrder(e: SubmitEvent) {
		e.preventDefault();
		// Mock payment — no real gateway in this static build.
		placed = true;
		clearCart();
		window.scrollTo(0, 0);
	}
</script>

<svelte:head>
	<title>Checkout — scape whisky</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="checkout">
	{#if placed}
		<div class="thanks">
			<p class="thanks-eyebrow">Order confirmed</p>
			<h1 class="thanks-title">ご注文ありがとうございます。</h1>
			<p class="thanks-body">
				確認メールをお送りしました。商品の発送準備が整い次第、改めてご連絡いたします。
			</p>
			<a href="/" class="thanks-link">トップへ戻る →</a>
		</div>
	{:else if cart.items.length === 0}
		<div class="thanks">
			<p class="thanks-eyebrow">Cart</p>
			<h1 class="thanks-title">カートは空です。</h1>
			<a href="/products/shunrai-in-gunma" class="thanks-link">商品を見る →</a>
		</div>
	{:else}
		<div class="grid">
			<!-- ───── Left: form ───── -->
			<form class="form" onsubmit={placeOrder}>
				<section class="block">
					<div class="block-head">
						<h2>Contact</h2>
					</div>
					<input type="email" placeholder="メールアドレス" required />
				</section>

				<section class="block">
					<div class="block-head">
						<h2>Delivery</h2>
					</div>
					<div class="field-grid">
						<select required>
							<option value="JP">日本</option>
						</select>
						<input class="full" type="text" placeholder="郵便番号" required />
						<input type="text" placeholder="姓" required />
						<input type="text" placeholder="名" required />
						<input class="full" type="text" placeholder="住所（市区町村・番地）" required />
						<input class="full" type="text" placeholder="建物名・部屋番号（任意）" />
						<input class="full" type="tel" placeholder="電話番号" required />
					</div>
				</section>

				<section class="block">
					<div class="block-head">
						<h2>Shipping method</h2>
					</div>
					<div class="ship-row">
						<span>{shipping === 0 ? '送料無料（¥30,000以上）' : '全国一律配送'}</span>
						<span class="ship-price">{shipping === 0 ? 'Free' : yen(shipping)}</span>
					</div>
				</section>

				<section class="block">
					<div class="block-head">
						<h2>Payment</h2>
						<span class="secure">🔒 SSL secured</span>
					</div>
					<div class="field-grid">
						<input class="full" type="text" placeholder="カード番号" inputmode="numeric" required />
						<input type="text" placeholder="MM / YY" required />
						<input type="text" placeholder="セキュリティコード" inputmode="numeric" required />
						<input class="full" type="text" placeholder="カード名義" required />
					</div>
				</section>

				<button type="submit" class="pay">Pay now — {yen(total)}</button>
				<p class="disclaimer">
					※ これはデモ環境です。実際の決済は行われません。本番では Shopify の決済を利用します。
				</p>
			</form>

			<!-- ───── Right: order summary ───── -->
			<aside class="summary">
				<div class="summary-inner">
					<div class="sum-lines">
						{#each cart.items as line (line.slug)}
							<div class="sum-line">
								<div class="sum-thumb">
									<img src={line.image} alt={line.name} />
									<span class="sum-qty">{line.qty}</span>
								</div>
								<div class="sum-meta">
									<p class="sum-name">{line.name}</p>
									<button type="button" class="sum-remove" onclick={() => removeLine(line.slug)}>削除</button>
								</div>
								<p class="sum-price">{yen(line.price * line.qty)}</p>
							</div>
						{/each}
					</div>

					<div class="sum-code">
						<input type="text" placeholder="ギフトカード・割引コード" />
						<button type="button">適用</button>
					</div>

					<dl class="sum-totals">
						<div>
							<dt>小計</dt>
							<dd>{yen(cartSubtotal())}</dd>
						</div>
						<div>
							<dt>配送料</dt>
							<dd>{shipping === 0 ? 'Free' : yen(shipping)}</dd>
						</div>
						<div class="sum-grand">
							<dt>合計</dt>
							<dd>{yen(total)}</dd>
						</div>
					</dl>
				</div>
			</aside>
		</div>
	{/if}
</div>

<style>
	.checkout {
		width: 100vw;
		margin-left: calc(var(--padding) * -1);
		margin-right: calc(var(--padding) * -1);
		min-height: 100svh;
		padding-top: 96px;
	}

	.grid {
		display: grid;
		grid-template-columns: 1fr;
		max-width: 1080px;
		margin: 0 auto;
	}

	@media (min-width: 860px) {
		.grid {
			grid-template-columns: 1.15fr 0.85fr;
			gap: 64px;
		}
	}

	/* ───── Form ───── */
	.form {
		padding: 0 var(--padding) var(--sp-12);
		display: flex;
		flex-direction: column;
		gap: var(--sp-7);
	}

	.block-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		margin-bottom: var(--sp-4);
	}

	.block-head h2 {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 16px;
		margin: 0;
		color: var(--c-text);
	}

	.secure {
		font-family: var(--font-en);
		font-size: 11px;
		color: var(--c-mute);
	}

	.field-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 10px;
	}

	input,
	select {
		appearance: none;
		font-family: var(--font-ja);
		font-size: 14px;
		padding: 14px 16px;
		border: 1px solid var(--c-line);
		border-radius: 8px;
		background: #fff;
		color: var(--c-text);
		width: 100%;
	}

	input::placeholder {
		color: var(--c-mute);
	}

	input:focus,
	select:focus {
		outline: none;
		border-color: var(--c-accent);
	}

	.field-grid .full {
		grid-column: 1 / -1;
	}

	.block > input {
		width: 100%;
	}

	.ship-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px;
		border: 1px solid var(--c-accent);
		border-radius: 8px;
		font-family: var(--font-ja);
		font-size: 13px;
	}

	.ship-price {
		font-family: var(--font-en);
		font-weight: 500;
	}

	.pay {
		appearance: none;
		border: none;
		cursor: pointer;
		background: var(--c-accent);
		color: var(--c-white);
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 15px;
		padding: 18px;
		border-radius: 999px;
		margin-top: var(--sp-2);
		transition: background var(--duration-default) ease;
	}

	.pay:hover {
		background: var(--c-text);
	}

	.disclaimer {
		font-family: var(--font-ja);
		font-size: 11px;
		color: var(--c-mute);
		margin: 0;
		line-height: 1.7;
	}

	/* ───── Summary ───── */
	.summary {
		background: #fff7ea;
		border-left: 1px solid var(--c-line);
	}

	.summary-inner {
		position: sticky;
		top: 96px;
		padding: var(--sp-8) var(--padding) var(--sp-8) var(--sp-8);
	}

	.sum-lines {
		display: flex;
		flex-direction: column;
		gap: var(--sp-5);
		margin-bottom: var(--sp-6);
	}

	.sum-line {
		display: grid;
		grid-template-columns: 56px 1fr auto;
		gap: var(--sp-4);
		align-items: center;
	}

	.sum-thumb {
		position: relative;
		width: 56px;
		height: 68px;
	}

	.sum-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border: 1px solid var(--c-line);
		border-radius: 6px;
	}

	.sum-qty {
		position: absolute;
		top: -8px;
		right: -8px;
		min-width: 20px;
		height: 20px;
		padding: 0 5px;
		background: var(--c-mute);
		color: #fff;
		border-radius: 999px;
		font-family: var(--font-en);
		font-size: 11px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.sum-name {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 13px;
		margin: 0 0 2px;
	}

	.sum-remove {
		appearance: none;
		background: none;
		border: none;
		font-family: var(--font-ja);
		font-size: 11px;
		color: var(--c-mute);
		text-decoration: underline;
		cursor: pointer;
		padding: 0;
	}

	.sum-price {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 13px;
		margin: 0;
	}

	.sum-code {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 10px;
		padding: var(--sp-6) 0;
		border-top: 1px solid var(--c-line);
	}

	.sum-code button {
		appearance: none;
		cursor: pointer;
		border: 1px solid var(--c-line);
		background: var(--c-bg);
		border-radius: 8px;
		padding: 0 18px;
		font-family: var(--font-en);
		font-size: 13px;
		color: var(--c-text);
	}

	.sum-totals {
		margin: 0;
		padding-top: var(--sp-6);
		border-top: 1px solid var(--c-line);
		display: flex;
		flex-direction: column;
		gap: var(--sp-3);
	}

	.sum-totals div {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
	}

	.sum-totals dt {
		font-family: var(--font-ja);
		font-size: 13px;
		color: var(--c-mute);
	}

	.sum-totals dd {
		font-family: var(--font-en);
		font-size: 14px;
		margin: 0;
	}

	.sum-grand dt {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 15px;
		color: var(--c-text);
	}

	.sum-grand dd {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 22px;
	}

	/* ───── Empty / thanks ───── */
	.thanks {
		max-width: 560px;
		margin: 0 auto;
		padding: var(--sp-12) var(--padding);
		text-align: center;
	}

	.thanks-eyebrow {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 12px;
		color: var(--c-accent);
		margin: 0 0 var(--sp-4);
	}

	.thanks-title {
		font-family: var(--font-ja);
		font-weight: 700;
		font-size: clamp(22px, 3vw, 30px);
		margin: 0 0 var(--sp-5);
		color: var(--c-text);
	}

	.thanks-body {
		font-family: var(--font-ja);
		font-size: 14px;
		line-height: 1.9;
		color: var(--c-mute);
		margin: 0 0 var(--sp-7);
	}

	.thanks-link {
		font-family: var(--font-en);
		font-size: 13px;
		color: var(--c-accent);
		text-decoration: none;
	}
</style>
