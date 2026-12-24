<script>
	import '../app.css';
	import { resolve } from '$app/paths';
	import { ThemeProvider } from 'flowbite-svelte';
	import { SquareTerminal } from '@lucide/svelte';
	import SiteHeader from '#lib/SiteHeader.svelte';
	import { theme } from '#lib/flowbite-theme.js';
	import { siteName } from '#lib/site.js';

	let { children } = $props();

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
					<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">
						<img src="/cc-by-nc-sa.svg" alt="CC BY-NC-SA 4.0" width="100" height="35" />
					</a>
					<p>
						<a href="https://boxingoctop.us" target="_blank" rel="noopener">A Boxing Octopus Creative Project</a>.
						Licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">CC BY-NC-SA 4.0</a>, except for third-party material.
						Code samples: <a href="/LICENSE-MIT.txt" target="_blank" rel="noopener">MIT</a>.
					</p>
				</div>
				<p class="trademark">
					Unofficial fan reference. OpenVMS and the OpenVMS logo are trademarks of <a href="https://vmssoftware.com" target="_blank" rel="noopener">VMS Software, Inc.</a>
				</p>
			</div>
		</footer>
	</div>
</ThemeProvider>
