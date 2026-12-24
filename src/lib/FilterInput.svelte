<script>
	// The filter box at the top of a page, with the match count. "/" jumps to it from anywhere on the page.
	import { Search } from '@lucide/svelte';

	/** @type {{ value: string, placeholder: string, label: string, count: string }} */
	let { value = $bindable(''), placeholder, label, count } = $props();
	let input = $state(/** @type {HTMLInputElement | undefined} */ (undefined));

	function onkeydown(/** @type {KeyboardEvent} */ e) {
		const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.matches('input, textarea, select'));
		if (e.key !== '/' || typing || e.metaKey || e.ctrlKey || e.altKey) return;
		e.preventDefault();
		input?.focus();
	}
</script>

<svelte:window {onkeydown} />

<search class="search">
	<label>
		<Search size={16} aria-hidden="true" />
		<input bind:this={input} type="search" bind:value {placeholder} autocomplete="off" aria-label={label} />
		<kbd aria-hidden="true">/</kbd>
	</label>
	<span class="count" aria-live="polite">{count}</span>
</search>
