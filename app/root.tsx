import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import './style.css'

export default function App() {
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <title>sbox.studio</title>
        <link rel="icon" href="/favicon.ico" sizes="128x128" />
        <link rel="icon" type="image/svg+xml" href="/images/logo.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <Links />
      </head>
      <body>
        <main className="bg-white pt-8 pb-16 antialiased lg:pt-16 lg:pb-24 dark:bg-gray-900">
          <div className="mx-auto flex max-w-7xl justify-between px-4">
            <article className="prose prose-slate dark:prose-invert lg:prose-xl">
              <Outlet />
            </article>
          </div>
        </main>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}
