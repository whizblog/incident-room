import test from 'node:test';
import assert from 'node:assert/strict';
import { loadPosts } from '../lib/whiz.mjs';
import { validateScenes } from '../lib/content.mjs';
test('original scenario has a start, reachable scenes, and a resolution', async () => {
  const scenes = validateScenes(await loadPosts('incident-room', {}));
  assert.equal(scenes.length, 6);
});
test('an unpublished target cannot become a broken reader choice', () => {
  assert.throws(
    () =>
      validateScenes([
        {
          slug: 'start',
          metadata: {
            start: true,
            stage: 'Alert',
            ending: true,
            choices: [{ label: 'Continue', slug: 'missing' }],
          },
        },
      ]),
    /missing published scene/,
  );
});
