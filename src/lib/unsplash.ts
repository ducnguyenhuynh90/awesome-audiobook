import { createApi } from 'unsplash-js';
import nodeFetch from 'node-fetch';
import type { UnsplashImage } from './types';

function getClient() {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) throw new Error('UNSPLASH_ACCESS_KEY is not set');
  return createApi({ accessKey, fetch: nodeFetch as unknown as typeof fetch });
}

export async function searchImages(keywords: string[], perPage = 4): Promise<UnsplashImage[]> {
  const query = keywords.slice(0, 3).join(' ');
  const unsplash = getClient();

  const result = await unsplash.search.getPhotos({ query, perPage, orientation: 'landscape' });
  if (result.errors || !result.response?.results.length) return [];

  return result.response.results.map((p) => ({
    id: p.id,
    url: p.urls.regular,
    thumbUrl: p.urls.thumb,
    altDescription: p.alt_description ?? query,
    credit: {
      name: p.user.name,
      link: `${p.user.links.html}?utm_source=awesome_audiobook&utm_medium=referral`,
    },
  }));
}
