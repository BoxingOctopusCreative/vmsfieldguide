<script>
	// A note in the site's colours, with a Lucide icon.
	//   tip:  practical notes on the guides (lightbulb)
	//   warn: things that bite (warning colours, triangle)
	//   info: credits and sources (neutral, info circle)
	import { Lightbulb, TriangleAlert, Info } from '@lucide/svelte';

	/** @type {{ kind?: 'tip' | 'warn' | 'info', title?: string, children: import('svelte').Snippet }} */
	let { kind = 'tip', title, children } = $props();

	const icons = { tip: Lightbulb, warn: TriangleAlert, info: Info };
	const Icon = $derived(icons[kind]);
</script>

<div class="note {kind}" role="note">
	<Icon size={18} aria-hidden="true" />
	<div class="grid min-w-0 gap-1">
		{#if title}<strong>{title}</strong>{/if}
		{@render children()}
	</div>
</div>
