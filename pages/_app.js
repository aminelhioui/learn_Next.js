// Global application wrapper for Next.js
// This component is rendered on every page. Use it to inject
// shared layout elements (navigation, footers, global styles).
import '../styles/globals.css'
import Head from 'next/head'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// The `App` component wraps all page components. `Component` is the
// active page, and `pageProps` are the props returned by data fetching
// methods like `getServerSideProps` or `getStaticProps`.
export default function App({ Component, pageProps }) {
  return (
    <>
      {/* Head entries shared across the site (favicon, mobile icon, theme color) */}
      <Head>
        <link rel="icon" href="/images/portfolio.png" />
        <link rel="apple-touch-icon" href="/images/portfolio.png" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Top navigation appears on every page */}
      <Navbar />

      {/* Main page content. Pages are injected here. */}
      <main>
        <Component {...pageProps} />
      </main>

      {/* Global footer shown on every page */}
      <Footer />
    </>
  )
}
