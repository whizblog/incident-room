import { cache } from 'react';
import { loadPosts } from './whiz.mjs';
export function validateScenes(scenes) {
  if (!scenes.length) return scenes;
  if (scenes.filter((s) => s.metadata.start === true).length !== 1)
    throw new Error('An incident needs exactly one start scene.');
  if (!scenes.some((s) => s.metadata.ending === true))
    throw new Error('An incident needs a resolution scene.');
  const slugs = new Set(scenes.map((s) => s.slug));
  for (const scene of scenes) {
    const m = scene.metadata;
    if (
      typeof m.stage !== 'string' ||
      !m.stage ||
      !Array.isArray(m.choices) ||
      m.choices.some(
        (c) => typeof c.label !== 'string' || !c.label || !slugs.has(c.slug),
      )
    )
      throw new Error(
        `Invalid choices or missing published scene: ${scene.slug}`,
      );
    if (!m.ending && !m.choices.length)
      throw new Error(`Non-ending scene has no choices: ${scene.slug}`);
  }
  const bySlug = new Map(scenes.map((s) => [s.slug, s]));
  const seen = new Set();
  const queue = [scenes.find((s) => s.metadata.start === true).slug];
  while (queue.length) {
    const slug = queue.pop();
    if (seen.has(slug)) continue;
    seen.add(slug);
    queue.push(...bySlug.get(slug).metadata.choices.map((c) => c.slug));
  }
  if (seen.size !== scenes.length)
    throw new Error('Some scenes are unreachable from the incident start.');
  return scenes;
}
export const getScenes = cache(async () => {
  if (process.env.WHIZ_STATIC_EXPORT !== '1') {
    const { connection } = await import('next/server.js');
    await connection();
  }
  return validateScenes(await loadPosts('incident-room'));
});
