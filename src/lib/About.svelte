<script>
	// What it is, why you'd use it, and when you wouldn't. The page adds the heading.
	import { about } from '#lib/about.js';
</script>

<div class="about">
	<p class="what">{@html about.what}</p>
	<div>
		<h3>Why You’d Use It</h3>
		<ul>{#each about.why as item (item)}<li>{@html item}</li>{/each}</ul>
	</div>
	<div>
		<h3>When to Pick Something Else</h3>
		<ul>{#each about.not as item (item)}<li>{@html item}</li>{/each}</ul>
	</div>
</div>
