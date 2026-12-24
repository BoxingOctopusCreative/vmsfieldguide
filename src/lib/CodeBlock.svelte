<script>
	import { Copy, Check } from '@lucide/svelte';
	import { copyText } from './copy.js';
	import { highlight } from './highlight.js';

	/** @type {{ code: string, lang?: string }} */
	let { code, lang = 'shell' } = $props();
	let pre = $state();
	let copied = $state(false);

	async function copy() {
		if (await copyText(code.trim(), pre)) {
			copied = true;
			setTimeout(() => (copied = false), 1200);
		}
	}
</script>

<div class="card">
	<div class="card-head">
		<span class="file">{lang}</span>
		<button type="button" class="copy" onclick={copy} aria-live="polite">
			{#if copied}<Check size={15} aria-hidden="true" /> Copied{:else}<Copy size={15} aria-hidden="true" /> Copy{/if}
		</button>
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (scrolls sideways, so the keyboard needs to reach it) -->
	<pre bind:this={pre} class="code" tabindex="0"><code>{@html highlight(code.trim(), lang)}</code></pre>
</div>
