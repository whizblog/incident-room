import Link from 'next/link';
import { getScenes } from '../lib/content.mjs';
export const dynamic = 'force-dynamic';
export default async function Home() {
  const scenes = await getScenes();
  const start = scenes.find((s) => s.metadata.start === true);
  return (
    <>
      <section className="hero">
        <span className="eyebrow">Interactive codelab / incident 001</span>
        <h1>
          The release is published.
          <br />
          <span>The website disagrees.</span>
        </h1>
        <p>
          You are on call. Launch is waiting. Follow the evidence, choose your
          next move, and repair the publishing pipeline.
        </p>
        <div className="stats">
          <span>~10 minutes</span>
          <span>{scenes.length} scenes</span>
          <span>Your choices shape the investigation</span>
        </div>
      </section>
      <div className="incident-grid">
        <section>
          <span className="pill">Fictional scenario · practical debugging</span>
          <h2>A story you can investigate.</h2>
          <p className="muted">
            An article exists in Whiz, but the custom frontend still shows
            yesterday's release. Is it the content, the API, the build, or the
            event connecting them?
          </p>
          <p className="muted">
            Read logs, question assumptions, and learn how a headless publishing
            workflow fits together. You can revisit any decision.
          </p>
          <div className="actions">
            {start ? (
              <Link className="button" href={`/scenes/${start.slug}`}>
                Take the incident →
              </Link>
            ) : (
              <p className="empty">Publish a complete scene graph to begin.</p>
            )}
          </div>
          <p className="panel-note">
            The entire scenario is Markdown and JSON metadata in Whiz. This
            frontend turns scene relationships into a playable learning
            experience.
          </p>
        </section>
        <aside className="incident-brief">
          <h2>INCIDENT BRIEF</h2>
          <dl>
            <dt>SEVERITY</dt>
            <dd>SEV 3 · publication delayed</dd>
            <dt>FIRST ALERT</dt>
            <dd>09:14 UTC</dd>
            <dt>KNOWN HEALTHY</dt>
            <dd>Content API, account, editor</dd>
            <dt>YOUR OBJECTIVE</dt>
            <dd>Make the latest release visible.</dd>
          </dl>
        </aside>
      </div>
    </>
  );
}
