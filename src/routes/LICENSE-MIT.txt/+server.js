import license from '../../../LICENSE-MIT?raw';

export const prerender = true;

// Serves the root LICENSE-MIT file, so the repo and the site share one copy.
export const GET = () =>
	new Response(license, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
