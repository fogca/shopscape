import { browser } from '$app/environment';
import type { Product } from '$lib/data/products';

export type CartLine = {
	slug: string;
	name: string;
	price: number;
	image: string;
	qty: number;
};

const KEY = 'scape-cart';

function load(): CartLine[] {
	if (!browser) return [];
	try {
		return JSON.parse(localStorage.getItem(KEY) || '[]');
	} catch {
		return [];
	}
}

// Reactive cart state (Svelte 5 runes module).
export const cart = $state<{ items: CartLine[]; open: boolean }>({
	items: load(),
	open: false
});

function persist() {
	if (browser) localStorage.setItem(KEY, JSON.stringify(cart.items));
}

export function addToCart(product: Product, qty = 1) {
	const line = cart.items.find((i) => i.slug === product.slug);
	if (line) {
		line.qty += qty;
	} else {
		cart.items.push({
			slug: product.slug,
			name: product.name,
			price: product.price,
			image: product.image,
			qty
		});
	}
	persist();
}

export function removeLine(slug: string) {
	cart.items = cart.items.filter((i) => i.slug !== slug);
	persist();
}

export function setQty(slug: string, qty: number) {
	const line = cart.items.find((i) => i.slug === slug);
	if (line) {
		line.qty = Math.max(1, qty);
		persist();
	}
}

export function clearCart() {
	cart.items = [];
	persist();
}

export function openCart() {
	cart.open = true;
}

export function closeCart() {
	cart.open = false;
}

export function cartCount(): number {
	return cart.items.reduce((n, i) => n + i.qty, 0);
}

export function cartSubtotal(): number {
	return cart.items.reduce((s, i) => s + i.price * i.qty, 0);
}
