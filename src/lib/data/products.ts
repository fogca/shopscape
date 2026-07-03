export type Product = {
	slug: string;
	name: string;
	nameJa: string;
	category: string;
	price: number;
	abv: string;
	volume: string;
	cask: string;
	maturation: string;
	farm: string;
	region: string;
	regionJa: string;
	barley: string;
	bottleNo: string;
	totalBottles: number;
	image: string;
	thumbs: string[];
	description: string;
	descriptionJa: string;
	tastingNotes: {
		nose: string;
		palate: string;
		finish: string;
	};
};

export const products: Product[] = [
	{
		slug: 'shunrai-in-gunma',
		name: 'Scape Whisky GM26',
		nameJa: 'スケープ ウイスキー GM26',
		category: 'Single Farm Series',
		price: 15000,
		abv: '46%',
		volume: '700ml',
		cask: 'American Oak (Ex-Bourbon)',
		maturation: '3 years',
		farm: 'Gunma, Japan',
		region: 'Gunma',
		regionJa: '群馬県',
		barley: 'Nijo barley',
		bottleNo: 'No. 124 / 320',
		totalBottles: 320,
		image: '/images/scape_product.webp',
		thumbs: ['/images/scape_product.webp', '/images/landscape-miyazaki.jpg', '/images/distillery-still.jpg'],
		description:
			'Nijo barley grown in Gunma, aged in American oak casks at our Miyazaki distillery. A single-region release that carries the character of the land in a single bottle.',
		descriptionJa:
			'群馬県で育てられた二条大麦を、宮崎の蒸留所でアメリカンオーク樽で熟成。土地の個性をそのまま閉じ込めた一本。',
		tastingNotes: {
			nose: 'Honey, dried apricot, soft oak spice',
			palate: 'Vanilla, ripe pear, warm cereal sweetness',
			finish: 'Long, gently smoky, with a hint of citrus zest'
		}
	},
	{
		slug: 'hokkaido-nijo',
		name: 'Scape Whisky HK26',
		nameJa: 'スケープ ウイスキー HK26',
		category: 'Single Farm Series',
		price: 16800,
		abv: '46%',
		volume: '700ml',
		cask: 'Oloroso Sherry Cask',
		maturation: '4 years',
		farm: 'Kitami Farm',
		region: 'Hokkaido',
		regionJa: '北海道｜北見',
		barley: 'Nijo barley',
		bottleNo: 'No. 052 / 280',
		totalBottles: 280,
		image: '/images/scape_product.webp',
		thumbs: ['/images/scape_product.webp', '/images/story-barley.jpg', '/images/gallery-maturation.jpg'],
		description:
			'Nijo barley grown in the cool climate of northern Hokkaido, aged in Oloroso sherry casks. A deeper, drier expression — slow-matured under crisp winters.',
		descriptionJa:
			'北海道の冷涼な気候で育った二条大麦を、オロロソシェリー樽で熟成。冬の凛とした空気の中で深まる、ドライで奥行きのある一本。',
		tastingNotes: {
			nose: 'Dark cherry, roasted nuts, leather',
			palate: 'Dried fig, walnut, sherry richness',
			finish: 'Dry, lingering, gently tannic'
		}
	}
];

export function getProduct(slug: string): Product | undefined {
	return products.find((p) => p.slug === slug);
}
