<script lang="ts">
	interface Props {
		/** HTML déjà assaini côté serveur par `renderMarkdown` (#lib/markdown/render). */
		html: string;
	}

	let { html }: Props = $props();
</script>

<!-- Assaini côté serveur (marked + sanitize-html) : aucun HTML brut de l'article n'arrive ici. -->
<!-- eslint-disable-next-line svelte/no-at-html-tags -->
{@html html}

<style>
	/* Reprend la mise en forme des anciens composants Markdown de @davincibot/components. */
	:global(.md-article) {
		color: white;
	}
	:global(.md-article h1),
	:global(.md-article h2),
	:global(.md-article h3),
	:global(.md-article h4),
	:global(.md-article h5),
	:global(.md-article h6) {
		color: white;
		font-weight: 700;
		letter-spacing: -0.025em;
		padding-block: 1rem;
	}
	:global(.md-article h1) {
		padding-top: 0;
		font-size: 1.875rem;
		line-height: 2.25rem;
	}
	:global(.md-article h2) {
		font-size: 1.5rem;
		line-height: 2rem;
	}
	:global(.md-article h3) {
		font-size: 1.25rem;
		line-height: 1.75rem;
	}
	:global(.md-article h4) {
		font-size: 1.125rem;
		line-height: 1.75rem;
	}
	:global(.md-article h5) {
		font-size: 1rem;
		line-height: 1.5rem;
	}
	:global(.md-article h6) {
		font-size: 0.875rem;
		line-height: 1.25rem;
	}
	:global(.md-article p) {
		margin-bottom: 0.5rem;
		text-align: justify;
		font-size: 1rem;
		line-height: 1.5rem;
	}
	:global(.md-article ul),
	:global(.md-article ol) {
		padding: 0.5rem 0 0.5rem 1rem;
	}
	:global(.md-article ul) {
		list-style-type: disc;
	}
	:global(.md-article ol) {
		list-style-type: decimal;
	}
	:global(.md-article li) {
		list-style-position: outside;
		margin-left: 1rem;
		padding-left: 1rem;
	}
	:global(.md-article table) {
		display: block;
		overflow-x: auto;
		width: 100%;
		border-collapse: collapse;
	}
	:global(.md-article th),
	:global(.md-article td) {
		border: 1px solid rgba(255, 255, 255, 0.15);
		padding: 0.5rem 1rem;
	}
	:global(.md-article pre) {
		margin-bottom: 0.5rem;
		font-size: 0.875rem;
		line-height: 1.25rem;
		white-space: pre-wrap;
	}
	:global(.md-article .md-image) {
		display: flex;
		width: 100%;
		flex-direction: column;
		align-items: center;
		padding-block: 1rem;
	}
	:global(.md-article img) {
		width: 75%;
		max-width: 100%;
		height: auto;
		border-radius: 0.5rem;
		box-shadow:
			0 10px 15px -3px rgb(0 0 0 / 0.1),
			0 4px 6px -4px rgb(0 0 0 / 0.1);
	}
	:global(.md-article .md-image-caption) {
		color: var(--color-muted, #828cc2);
		font-size: 0.875rem;
		line-height: 1.25rem;
	}
	:global(.md-article a) {
		color: oklch(70.7% 0.165 254.624);
		text-decoration: underline;
	}
	:global(.md-article a:hover) {
		color: oklch(80.9% 0.105 251.813);
	}
	:global(.md-article code) {
		font-family:
			ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New',
			monospace;
	}
	:global(.md-article hr) {
		border-color: rgba(255, 255, 255, 0.15);
	}
</style>
