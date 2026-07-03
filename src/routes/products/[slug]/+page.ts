import { error } from '@sveltejs/kit';
import { products, getProduct } from '$lib/data/products';

export const prerender = true;

// Prerender every known product slug.
export function entries() {
	return products.map((p) => ({ slug: p.slug }));
}

export function load({ params }) {
	const product = getProduct(params.slug);
	if (!product) throw error(404, 'Product not found');
	const related = products.filter((p) => p.slug !== params.slug);
	return { product, related };
}
