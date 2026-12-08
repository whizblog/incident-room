import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getScenes } from '../../../lib/content.mjs';
import { renderMarkdown } from '../../../lib/markdown.mjs';
import Trail from '../../../components/Trail';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const scene = (await getScenes()).find((s) => s.slug === slug);
  return scene ? { title: scene.title, description: scene.summary } : {};
}
export default async function Scene({ params }) {
  const { slug } = await params;
  const scenes = await getScenes();
  const scene = scenes.find((s) => s.slug === slug);
  if (!scene) notFound();
  const start = scenes.find((s) => s.metadata.start === true).slug;
  return (
    <div className="scene-layout">
      <article className="scene">
        <Link className="eyebrow" href="/">
          ← Incident briefing
        </Link>
        <div style={{ marginTop: 28 }}>
          <span className="pill">{scene.metadata.stage}</span>
        </div>
        <h1>{scene.title}</h1>
        <p className="dek">{scene.summary}</p>
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(scene.content) }}
        />
        {scene.metadata.choices.length > 0 && (
          <section aria-label="Choose your next action">
            <h2 className="eyebrow" style={{ marginTop: 40 }}>
              Your next move
            </h2>
            <div className="choices">
              {scene.metadata.choices.map((choice) => (
                <Link
                  key={choice.slug}
                  className="choice"
                  href={`/scenes/${choice.slug}`}
                >
                  {choice.label}
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </section>
        )}
        {scene.metadata.ending && (
          <div className="actions">
            <Link className="button" href="/">
              Back to the briefing
            </Link>
            <a
              className="button secondary"
              href="https://github.com/whizblog/incident-room"
            >
              Build your own scenario ↗
            </a>
          </div>
        )}
      </article>
      <Trail slug={scene.slug} title={scene.title} start={start} />
    </div>
  );
}

export async function generateStaticParams() {
  if (process.env.WHIZ_STATIC_EXPORT !== '1') return [];
  const posts = await getScenes();
  return posts.map((post) => ({ slug: post.slug }));
}
