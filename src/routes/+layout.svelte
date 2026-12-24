<script>
	import '../app.css';
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import { ThemeProvider } from 'flowbite-svelte';
	import { SquareTerminal } from '@lucide/svelte';
	import SiteHeader from '#lib/SiteHeader.svelte';
	import { theme } from '#lib/flowbite-theme.js';
	import { siteName } from '#lib/site.js';

	let { children } = $props();

	// Prerendered with the build year, then corrected in the browser so it's always the current year.
	let year = $state(new Date().getFullYear());
	onMount(() => (year = new Date().getFullYear()));

	const links = [
		{ href: resolve('/compare'), label: 'VMS vs. Unix' },
		{ href: resolve('/dcl'), label: 'Simulator' },
		{ href: resolve('/history'), label: 'History' },
		{ href: resolve('/why'), label: 'Why VMS?' },
		{ href: resolve('/get'), label: 'Get OpenVMS' },
		{ href: resolve('/qemu'), label: 'On a Mac' },
		{ href: resolve('/pc'), label: 'On a PC' }
	];
</script>

<ThemeProvider {theme}>
	<div class="site">
		<a class="skip-link" href="#main">Skip to content</a>

		<SiteHeader name={siteName} {links}>
			{#snippet mark()}<SquareTerminal size={24} class="shrink-0 text-accent" aria-hidden="true" />{/snippet}
		</SiteHeader>

		<main id="main">{@render children()}</main>

		<footer class="site-footer">
			<div class="wrap">
				<div>
					<p>
						<a href="https://boxingoctop.us" target="_blank" rel="noopener">A Boxing Octopus Creative Project</a>.
						Copyright {year}. All rights reserved.
					</p>
				</div>
				<p class="trademark">
					Unofficial fan reference. OpenVMS and the OpenVMS logo are trademarks of <a href="https://vmssoftware.com" target="_blank" rel="noopener">VMS Software, Inc.</a>
				</p>
			</div>
		</footer>
	</div>
</ThemeProvider>
