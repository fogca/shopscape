<script lang="ts">
	// Cask Owner Program — spec-sheet content on an inverted (peated brown)
	// theme with a full-bleed hero. Cask type is fixed; no barley selection.
	const cask: { label: string; value: string }[] = [
		{ label: '樽', value: 'アメリカンオーク樽 ※樽種の選択はできません' },
		{ label: '容量', value: '250L' },
		{
			label: '大麦',
			value: '国産大麦。蒸留年のシングルファームシリーズに準じます（産地・品種の指定はできません）'
		},
		{ label: '熟成期間', value: '3年以上10年以内（瓶詰め時期は期間内でご指定いただけます）' },
		{ label: '想定本数', value: '約280〜300本（700ml換算・カスクストレングス・3年熟成時の目安）' },
		{ label: '保管', value: '株式会社都城クラフト蒸留所の熟成庫' }
	];

	const price: { label: string; value: string }[] = [
		{ label: '価格', value: '¥3,000,000' },
		{ label: '価格に含まれるもの', value: '原酒代、熟成期間中の保管料・保険料' },
		{
			label: '別途費用',
			value: 'ボトリング時に精算：酒税・消費税・瓶詰め費用・ラベル代・送料'
		}
	];

	const bottling: { label: string; value: string }[] = [
		{ label: '時期', value: '樽詰めから3年経過後、10年までの間でご指定ください' },
		{ label: '度数', value: 'カスクストレングス、または加水（46%目安）のいずれかを選択' },
		{
			label: '本数',
			value: '熟成中の蒸発（年5〜6%目安）により減少します。実本数は瓶詰め時に確定します'
		},
		{
			label: 'ラベル',
			value: '樽番号・熟成情報を記載した標準ラベル。オリジナルラベルは別途ご相談ください'
		},
		{ label: '納品', value: '一樽分を一括で瓶詰めし、ご指定の場所へお届けします' }
	];
</script>

<svelte:head>
	<title>Cask Owner Program — Scape Whisky</title>
	<meta
		name="description"
		content="Scapeのカスクオーナー制度。概要、樽の仕様、価格とお申し込み方法、購入後の流れ、ボトリングについて。"
	/>
</svelte:head>

<div class="shell">
	<!-- ─── Hero ─── -->
	<section class="hero">
		<img src="/images/distillery-still.jpg" alt="" class="hero-bg" />
		<div class="hero-inner">
			<p class="hero-eyebrow">Cask Owner Program</p>
			<h1 class="hero-title">
				own a cask,<br />
				own a landscape.
			</h1>
		</div>
	</section>

	<article class="docpage">
		<p class="docpage-lead">
			瓶詰め前のウイスキー原酒を、樽単位でご購入いただく制度です。原酒は都城の蒸留所内で熟成し、ご指定のタイミングで瓶詰めしてお届けします。
		</p>

		<!-- 01 概要 -->
		<section class="doc-section">
			<h2 class="doc-heading"><span class="doc-num">01</span>概要</h2>
			<p class="doc-body">
				カスクオーナーは、一樽分の原酒とその熟成を予約する購入形態です。樽はアメリカンオーク、大麦は蒸留年のシングルファームシリーズに準じるため、仕様の選択はありません。オーナーが決めるのは、瓶詰めの時期と度数です。年間の販売樽数には限りがあります。
			</p>
		</section>

		<!-- 02 樽の仕様 -->
		<section class="doc-section">
			<h2 class="doc-heading"><span class="doc-num">02</span>樽の仕様</h2>
			<dl class="doc-spec">
				{#each cask as row (row.label)}
					<div class="doc-row">
						<dt>{row.label}</dt>
						<dd>{row.value}</dd>
					</div>
				{/each}
			</dl>
		</section>

		<!-- 03 価格・お申し込み -->
		<section class="doc-section">
			<h2 class="doc-heading"><span class="doc-num">03</span>価格・お申し込み</h2>
			<dl class="doc-spec">
				{#each price as row (row.label)}
					<div class="doc-row">
						<dt>{row.label}</dt>
						<dd>{row.value}</dd>
					</div>
				{/each}
			</dl>

			<ol class="doc-steps">
				<li>メールにてお問い合わせください</li>
				<li>内容とお見積もりをご案内します</li>
				<li>契約の締結後、代金をお支払いいただきます</li>
				<li>蒸留・樽詰めを行い、樽番号とオーナー名を記録します</li>
			</ol>
		</section>

		<!-- 04 購入後の流れ -->
		<section class="doc-section">
			<h2 class="doc-heading"><span class="doc-num">04</span>購入後の流れ</h2>
			<dl class="doc-spec">
				<div class="doc-row">
					<dt>熟成・保管</dt>
					<dd>原酒は蒸留所内で熟成します。この間の酒税はかかりません</dd>
				</div>
				<div class="doc-row">
					<dt>定期レポート</dt>
					<dd>樽の状態を定期的にレポートします</dd>
				</div>
				<div class="doc-row">
					<dt>サンプル・見学</dt>
					<dd>熟成中のサンプル送付、蒸留所見学は別途ご相談ください</dd>
				</div>
				<div class="doc-row">
					<dt>名義変更</dt>
					<dd>所定の手続きにより可能です。条件は契約書に定めます</dd>
				</div>
			</dl>
		</section>

		<!-- 05 ボトリング -->
		<section class="doc-section">
			<h2 class="doc-heading"><span class="doc-num">05</span>ボトリング</h2>
			<dl class="doc-spec">
				{#each bottling as row (row.label)}
					<div class="doc-row">
						<dt>{row.label}</dt>
						<dd>{row.value}</dd>
					</div>
				{/each}
			</dl>
		</section>

		<!-- 06 留意事項 -->
		<section class="doc-section">
			<h2 class="doc-heading"><span class="doc-num">06</span>留意事項</h2>
			<ul class="doc-notes">
				<li>蒸発による目減り、および熟成結果は補償の対象外です。</li>
				<li>完成したボトルの継続的な販売には、酒類販売業免許が必要です。</li>
				<li>飲食店の店舗内での提供に免許は不要です（未開封ボトルの店頭販売を除く）。</li>
				<li>熟成期間の上限（10年）を超える延長はできません。</li>
				<li>税務・会計処理の詳細は、税理士等の専門家にご確認ください。</li>
			</ul>
		</section>

		<!-- お問い合わせ -->
		<section class="doc-section doc-contact">
			<h2 class="doc-heading">お問い合わせ</h2>
			<p class="doc-body">
				お申し込み・ご相談は、下記までご連絡ください。
			</p>
			<a href="mailto:cask@scapewhisky.com?subject=Cask Owner Program" class="doc-mail">
				cask@scapewhisky.com →
			</a>
		</section>
	</article>
</div>

<style>
	/* Inverted theme — desaturated dark-chocolate ground, cream type */
	.shell {
		--dk-bg: var(--c-cocoa);
		--dk-text: #fff5e1;
		--dk-mute: rgba(255, 245, 225, 0.62);
		--dk-line: rgba(255, 245, 225, 0.22);

		background: var(--dk-bg);
		color: var(--dk-text);
		margin-left: calc(var(--padding) * -1);
		margin-right: calc(var(--padding) * -1);
	}

	/* ─── Hero ─── */
	.hero {
		position: relative;
		height: 72vh;
		min-height: 480px;
		overflow: hidden;
		display: flex;
		align-items: flex-end;
		padding: var(--padding) var(--padding) var(--sp-9);
	}

	.hero-bg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: brightness(0.72);
	}

	.hero::after {
		content: '';
		position: absolute;
		inset: 0;
		/* Settle the image into the dark page below */
		background: linear-gradient(180deg, rgba(49, 34, 26, 0) 55%, rgba(49, 34, 26, 0.88) 100%);
	}

	.hero-inner {
		position: relative;
		z-index: 1;
		max-width: 980px;
		margin: 0 auto;
		width: 100%;
	}

	.hero-eyebrow {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 12px;
		color: var(--dk-text);
		opacity: 0.8;
		margin: 0 0 var(--sp-4);
	}

	.hero-title {
		font-family: var(--font-en);
		font-weight: 900;
		font-size: clamp(44px, 6.5vw, 88px);
		line-height: 1.05;
		letter-spacing: 0;
		text-transform: lowercase;
		color: var(--dk-text);
		margin: 0;
	}

	/* ─── Document body ─── */
	.docpage {
		max-width: 720px;
		margin: 0 auto;
		padding: var(--sp-9) var(--padding) var(--sp-11);
	}

	.docpage-lead {
		font-family: var(--font-ja);
		font-weight: 500;
		font-size: 13.5px;
		line-height: 1.9;
		color: var(--dk-text);
		margin: 0 0 var(--sp-10);
	}

	.doc-section {
		margin-bottom: var(--sp-10);
	}

	.doc-heading {
		font-family: var(--font-ja);
		font-weight: 800;
		font-size: 16px;
		color: var(--dk-text);
		margin: 0 0 var(--sp-6);
		display: flex;
		align-items: baseline;
		gap: var(--sp-4);
	}

	.doc-num {
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 12px;
		color: var(--c-accent);
	}

	.doc-body {
		font-family: var(--font-ja);
		font-weight: 500;
		font-size: 13.5px;
		line-height: 2;
		color: var(--dk-text);
		margin: 0;
	}

	/* Spec rows */
	.doc-spec {
		margin: 0;
	}

	.doc-row {
		display: grid;
		grid-template-columns: 200px 1fr;
		gap: var(--sp-5);
		padding: var(--sp-5) 0;
		border-bottom: 1px solid var(--dk-line);
	}

	.doc-row:first-child {
		border-top: 1px solid var(--dk-line);
	}

	.doc-row dt {
		font-family: var(--font-ja);
		font-weight: 800;
		font-size: 13px;
		line-height: 1.8;
		color: var(--dk-text);
	}

	.doc-row dd {
		font-family: var(--font-ja);
		font-weight: 500;
		font-size: 14px;
		line-height: 1.85;
		color: var(--dk-text);
		margin: 0;
	}

	/* Numbered steps */
	.doc-steps {
		list-style: none;
		counter-reset: step;
		margin: var(--sp-7) 0 0;
		padding: 0;
	}

	.doc-steps li {
		counter-increment: step;
		position: relative;
		padding: var(--sp-4) 0 var(--sp-4) 44px;
		border-bottom: 1px solid var(--dk-line);
		font-family: var(--font-ja);
		font-weight: 500;
		font-size: 14px;
		line-height: 1.85;
		color: var(--dk-text);
	}

	.doc-steps li::before {
		content: counter(step, decimal-leading-zero);
		position: absolute;
		left: 0;
		top: calc(var(--sp-4) + 2px);
		font-family: var(--font-en);
		font-weight: 500;
		font-size: 12px;
		color: var(--c-accent);
	}

	/* Notes */
	.doc-notes {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.doc-notes li {
		position: relative;
		padding: 0 0 var(--sp-3) 18px;
		font-family: var(--font-ja);
		font-weight: 500;
		font-size: 13px;
		line-height: 1.9;
		color: var(--dk-mute);
	}

	.doc-notes li::before {
		content: '・';
		position: absolute;
		left: 0;
	}

	/* Contact */
	.doc-contact {
		margin-bottom: 0;
	}

	.doc-mail {
		display: inline-block;
		margin-top: var(--sp-5);
		font-family: var(--font-en);
		font-weight: 500;
		font-size: clamp(18px, 2vw, 22px);
		color: var(--dk-text);
		text-decoration: underline;
		text-underline-offset: 6px;
		transition: color var(--duration-default) ease;
	}

	.doc-mail:hover {
		color: var(--c-accent);
	}

	@media (max-width: 540px) {
		.hero {
			height: 60vh;
			min-height: 420px;
		}

		.doc-row {
			grid-template-columns: 1fr;
			gap: 2px;
		}

		.doc-row dt {
			font-size: 12px;
		}

		.doc-row dd {
			font-size: 13.5px;
		}
	}
</style>
