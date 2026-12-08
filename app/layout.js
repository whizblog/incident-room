import Link from 'next/link';
import './globals.css';
import ThemeSwitch from '../components/ThemeSwitch';
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  title: { default: 'Incident Room', template: '%s · Incident Room' },
  description:
    'A branching incident-response codelab powered by Markdown and metadata.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/theme.js`}
          data-theme-key="whiz-theme:incident-room"
        ></script>
      </head>
      <body className="incident-room">
        <a className="skip" href="#main">
          Skip to content
        </a>
        {process.env.WHIZ_STATIC_EXPORT === '1' && (
          <aside className="demo-banner">
            Live preview with sample content ·{' '}
            <a href="https://whizblog.github.io/">Explore all Whiz starters</a>
          </aside>
        )}
        <div className="shell">
          <header className="topbar">
            <Link className="brand" href="/">
              ◉ INCIDENT ROOM
            </Link>
            <nav aria-label="Main">
              <Link href="/">Briefing</Link>
              <a href="https://github.com/whizblog/incident-room">Source</a>
              <ThemeSwitch />
            </nav>
          </header>
          <main id="main">{children}</main>
          <footer>
            <span>A fictional incident. A useful lesson.</span>
            <span>
              Content powered by <a href="https://whiz.pub">Whiz</a> · MIT
              starter
            </span>
          </footer>
        </div>
      </body>
    </html>
  );
}
