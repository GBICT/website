import { baseMeta } from '~/utils/meta';
import { getPosts } from './posts.server';
import { json } from '@remix-run/cloudflare';

export async function loader() {
  const allPosts = await getPosts();

  // The featured post is picked per language in the component, because the
  // Dutch and the English version of a piece each have their own.
  return json({ posts: allPosts });
}

export function meta() {
  return baseMeta({
    title: 'Artikelen',
    description:
      'Artikelen van GBICT over software op maat, bedrijfsprocessen automatiseren, koppelingen en AI, en over de producten die we zelf bouwen.',
  });
}

export { Articles as default } from './articles';
