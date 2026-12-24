<script>
	// Jump links to a page's sections.
	/** @type {{ links: Array<[string, string]>, label?: string }} */
	let { links, label = 'Sections' } = $props();
</script>

<nav class="chips" aria-label={label}>
	{#each links as [id, text] (id)}
		<a href="#{id}">{text}</a>
	{/each}
</nav>
