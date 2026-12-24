import { Marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const escapeHtml = (value: string): string =>
	value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');

/**
 * Une image garde la légende (titre, à défaut texte alternatif) affichée sous
 * elle, comme le faisait l'ancien rendu par composants. Des `span` plutôt
 * qu'un `figure`, car l'image se trouve à l'intérieur d'un paragraphe.
 */
const marked = new Marked({
	renderer: {
		image({ href, title, text }) {
			const caption = title ?? text;
			const titleAttribute = title ? ` title="${escapeHtml(title)}"` : '';
			return (
				`<span class="md-image"><img src="${escapeHtml(href)}" alt="${escapeHtml(text)}"${titleAttribute}>` +
				(caption ? `<span class="md-image-caption">${escapeHtml(caption)}</span>` : '') +
				'</span>'
			);
		}
	}
});

/**
 * Rend le Markdown d'un article en HTML assaini : seul ce HTML est injecté
 * dans la page. Le HTML brut écrit dans le Markdown (balises, attributs
 * d'événement, scripts) est retiré par sanitize-html.
 */
export async function renderMarkdown(markdown: string | null | undefined): Promise<string> {
	const rawHtml = await marked.parse(markdown ?? '');
	return sanitizeHtml(rawHtml, {
		allowedTags: sanitizeHtml.defaults.allowedTags.concat([
			'img',
			'h1',
			'h2',
			'h3',
			'h4',
			'h5',
			'h6',
			'pre',
			'code',
			'table',
			'thead',
			'tbody',
			'tr',
			'th',
			'td'
		]),
		allowedAttributes: {
			...sanitizeHtml.defaults.allowedAttributes,
			a: ['href', 'name', 'target', 'rel'],
			img: ['src', 'alt', 'title'],
			code: ['class'],
			span: ['class']
		},
		allowedClasses: {
			span: ['md-image', 'md-image-caption']
		},
		transformTags: {
			a: sanitizeHtml.simpleTransform('a', { target: '_blank', rel: 'noopener noreferrer' })
		}
	});
}
