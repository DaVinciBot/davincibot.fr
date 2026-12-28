import { describe, expect, it } from 'vitest';

import { renderMarkdown } from '../../src/lib/markdown/render';

describe('renderMarkdown', () => {
	it('renders Markdown formatting', async () => {
		const html = await renderMarkdown('# Titre\n\nUn **gras** et `code`.\n\n- a\n- b');

		expect(html).toContain('<h1>Titre</h1>');
		expect(html).toContain('<strong>gras</strong>');
		expect(html).toContain('<code>code</code>');
		expect(html).toContain('<li>a</li>');
	});

	it('keeps HTML entities written in the Markdown as text', async () => {
		const html = await renderMarkdown('3 &lt; 5 et &lt;b&gt;gras&lt;/b&gt;');

		expect(html).toBe('<p>3 &lt; 5 et &lt;b&gt;gras&lt;/b&gt;</p>\n');
	});

	it('strips raw HTML, event handlers and scripts', async () => {
		const html = await renderMarkdown(
			'<script>alert(1)</script>\n\nTexte <img src="x" onerror="alert(1)"> <iframe src="https://evil.test"></iframe>'
		);

		expect(html).not.toContain('<script');
		expect(html).not.toContain('onerror');
		expect(html).not.toContain('<iframe');
	});

	it('opens links in a new tab without opener and drops javascript: URLs', async () => {
		const html = await renderMarkdown('[site](https://davincibot.fr) [x](javascript:alert(1))');

		expect(html).toContain(
			'<a href="https://davincibot.fr" target="_blank" rel="noopener noreferrer">site</a>'
		);
		expect(html).not.toContain('javascript:');
	});

	it('renders images with their caption', async () => {
		const html = await renderMarkdown('![Robot " <b>](https://example.com/r.jpg "La coupe")');

		expect(html).toContain('<span class="md-image">');
		expect(html).toContain('src="https://example.com/r.jpg"');
		expect(html).toContain('title="La coupe"');
		expect(html).toContain('<span class="md-image-caption">La coupe</span>');
		expect(html).not.toContain('<b>');
	});

	it('returns an empty string for empty Markdown', async () => {
		expect(await renderMarkdown('')).toBe('');
		expect(await renderMarkdown(null)).toBe('');
	});
});
