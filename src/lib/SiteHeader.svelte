<script>
	// The header every cheat sheet site shares: name, page links, then all sheets, theme and menu.
	// The layout is in skeleton.css. `mark` is the logo in front of the name.
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { LayoutGrid, Menu, X } from '@lucide/svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	/** @type {{ name?: string, links: { href: string, label: string }[], mark?: import('svelte').Snippet }} */
	let { name, links, mark } = $props();
	let open = $state(false);
	let header = $state(/** @type {HTMLElement | undefined} */ (undefined));
	let button = $state(/** @type {HTMLButtonElement | undefined} */ (undefined));

	afterNavigate(() => {
		open = false;
	});

	function onclick(/** @type {MouseEvent} */ e) {
		// composedPath, because the clicked icon is already swapped out of the page by now.
		if (header && !e.composedPath().includes(header)) open = false;
	}

	function onkeydown(/** @type {KeyboardEvent} */ e) {
		if (e.key !== 'Escape' || !open) return;
		open = false;
		button?.focus();
	}
</script>

<svelte:window {onclick} {onkeydown} />

<header class="site-header" bind:this={header}>
	<div class="wrap">
		<a class="brand" href={resolve('/')}>
			{@render mark?.()}
			{#if name}<span>{name}</span>{/if}
		</a>
		<nav id="page-links" class={['page-links', { open }]} aria-label="Site">
			{#each links as { href, label } (href)}
				<a {href} aria-current={page.url.pathname === href ? 'page' : undefined}>{label}</a>
			{/each}
		</nav>
		<div class="tools">
			<a class="icon-btn" href="https://cheatsheets.boxingoctopus.io" aria-label="All cheat sheets" title="All cheat sheets">
				<LayoutGrid size={18} aria-hidden="true" />
			</a>
			<ThemeToggle />
			<button bind:this={button} type="button" class="icon-btn menu-btn" aria-label="Menu" title="Menu" aria-controls="page-links" aria-expanded={open} onclick={() => (open = !open)}>
				{#if open}<X size={18} aria-hidden="true" />{:else}<Menu size={18} aria-hidden="true" />{/if}
			</button>
		</div>
	</div>
</header>
