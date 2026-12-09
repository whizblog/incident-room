import Link from 'next/link';
import { getScenes } from '../lib/content.mjs';
import { renderMarkdown } from '../lib/markdown.mjs';
import Trail from '../components/Trail';
export default async function Home() {
  const scenes = await getScenes(),
    start = scenes.find((s) => s.metadata.start === true);
  if (!start) return <p>Publish a complete scenario to begin.</p>;
  return (
    <>
      <div className="incident-strip">
        <strong>INCIDENT 001</strong>
        <span>Publication delayed</span>
        <span>Simulation · SEV 3</span>
      </div>
      <div className="scene-layout">
        <article className="scene">
          <span className="pill">{start.metadata.stage}</span>
          <h1>{start.title}</h1>
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(start.content) }}
          />
          <section className="choices" aria-label="Choose your next action">
            {start.metadata.choices.map((c) => (
              <Link className="choice" key={c.slug} href={'/scenes/' + c.slug}>
                {c.label}
              </Link>
            ))}
          </section>
        </article>
        <Trail slug={start.slug} title={start.title} start={start.slug} />
      </div>
    </>
  );
}
