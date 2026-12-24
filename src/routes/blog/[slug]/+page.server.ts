import { renderMarkdown } from '#lib/markdown/render.js';
import type { BlogSupabaseClient } from '#lib/server/blogPosts.js';
import { fetchBlogPostBySlug } from '#lib/server/blogPosts.js';
import type { Json } from '@davincibot/database-types';
import { error as kitError } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const prerender = false;

const isRecord = (value: Json | undefined): value is Record<string, Json | undefined> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

const stringFromMeta = (
	meta: Record<string, Json | undefined>,
	key: string
): string | undefined => {
	const value = meta[key];
	return typeof value === 'string' ? value : undefined;
};

export const load: PageServerLoad = async ({
	depends,
	params,
	setHeaders,
	locals: { supabase }
}) => {
	depends('web:post');

	if (!supabase) {
		kitError(404, 'Article introuvable');
	}

	const { slug } = params;
	const blogSupabase = supabase as unknown as BlogSupabaseClient;

	const { data, error: dbError } = await fetchBlogPostBySlug(blogSupabase, slug);

	if (dbError && dbError.code !== 'PGRST116') {
		kitError(500, dbError.message);
	}

	if (!data) {
		kitError(404, 'Article introuvable');
	}

	const meta = isRecord(data.data) ? data.data : {};
	const markdown =
		data.body ?? stringFromMeta(meta, 'content') ?? stringFromMeta(meta, 'body') ?? '';
	const html = await renderMarkdown(markdown);

	setHeaders({ 'cache-control': 'public, max-age=60' });

	return {
		post: {
			title: data.title,
			slug: data.slug,
			meta,
			body: data.body ?? '',
			html,
			updatedAt: data.last_update,
			publishedAt: data.publish_date
		}
	};
};
