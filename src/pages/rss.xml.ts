import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../data/site';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return rss({
    title: `${site.brand} — McKinney Real Estate Journal`,
    description:
      'Hyperlocal McKinney, Texas real estate insights, neighborhood guides, and market updates from North Realty Group TX.',
    site: context.site ?? site.url,
    items: posts
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        link: `/blog/${post.slug}/`,
        categories: [post.data.category],
        author: post.data.author,
      })),
    customData: '<language>en-us</language>',
  });
}
