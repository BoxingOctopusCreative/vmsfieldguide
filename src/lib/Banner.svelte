<script>
	// Page title banner: eyebrow, title and intro on the left, the OpenVMS logo on the right.
	// On narrow screens the logo moves above the title (see .hero in app.css).
	/** @type {{ eyebrow: string, title: string, children: import('svelte').Snippet }} */
	let { eyebrow, title, children } = $props();
</script>

<header class="hero">
	<div class="wrap">
		<div class="hero-text">
			<div class="eyebrow">{eyebrow}</div>
			<h1>{title}</h1>
			<p class="lede">{@render children()}</p>
		</div>
		<img class="hero-logo" src="/openvms-logo.svg" alt="OpenVMS" width="465" height="108" />
	</div>
</header>
