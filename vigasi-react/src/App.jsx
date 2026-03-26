import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import About      from './components/About'
import HeroImage  from './components/HeroImage'
import Values     from './components/Values'
import Timeline   from './components/Timeline'
import Leadership from './components/Leadership'
import CTA        from './components/CTA'
import Footer     from './components/Footer'

const SEO_TITLE       = 'VIGASI – Future of Enterprise Technology'
const SEO_DESCRIPTION = 'VIGASI is a global technology company infusing Super Intelligence into Finance, IT, Medical, and Semiconductor industries. Transforming enterprises worldwide.'
const SEO_URL         = 'https://www.vigasi.com/'
const SEO_IMAGE       = 'https://www.vigasi.com/images/og_banner.png'
const SEO_KEYWORDS    = 'VIGASI, enterprise technology, AI, super intelligence, finance AI, medical AI, semiconductor technology, IT solutions, artificial intelligence'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SEO_URL}#organization`,
      name: 'VIGASI',
      url: SEO_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SEO_URL}images/logo.png`,
      },
      description: SEO_DESCRIPTION,
      foundingDate: '2019',
      sameAs: [
        'https://www.linkedin.com/company/vigasi',
        'https://twitter.com/vigasi',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'contact@vigasi.com',
        telephone: '+1-800-VIGASI-0',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SEO_URL}#website`,
      url: SEO_URL,
      name: 'VIGASI',
      publisher: { '@id': `${SEO_URL}#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SEO_URL}?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${SEO_URL}#webpage`,
      url: SEO_URL,
      name: SEO_TITLE,
      description: SEO_DESCRIPTION,
      isPartOf: { '@id': `${SEO_URL}#website` },
      about: { '@id': `${SEO_URL}#organization` },
    },
  ],
}

export default function App() {
  /* Fade-in on scroll using IntersectionObserver */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    const els = document.querySelectorAll('.fade-in')
    els.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* ── SEO ── */}
      <Helmet>
        {/* Primary */}
        <html lang="en" />
        <title>{SEO_TITLE}</title>
        <meta name="description"  content={SEO_DESCRIPTION} />
        <meta name="keywords"     content={SEO_KEYWORDS} />
        <meta name="author"       content="VIGASI Corporation" />
        <meta name="robots"       content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="theme-color"  content="#060f2a" />
        <link rel="canonical"     href={SEO_URL} />

        {/* Open Graph */}
        <meta property="og:type"        content="website" />
        <meta property="og:url"         content={SEO_URL} />
        <meta property="og:title"       content={SEO_TITLE} />
        <meta property="og:description" content={SEO_DESCRIPTION} />
        <meta property="og:image"       content={SEO_IMAGE} />
        <meta property="og:image:width"  content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name"   content="VIGASI" />
        <meta property="og:locale"      content="en_US" />

        {/* Twitter Card */}
        <meta name="twitter:card"        content="summary_large_image" />
        <meta name="twitter:site"        content="@vigasi" />
        <meta name="twitter:creator"     content="@vigasi" />
        <meta name="twitter:title"       content={SEO_TITLE} />
        <meta name="twitter:description" content={SEO_DESCRIPTION} />
        <meta name="twitter:image"       content={SEO_IMAGE} />

        {/* Favicon */}
        <link rel="icon"             type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      </Helmet>

      <div className="stars" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <HeroImage />
        <Values />
        <Timeline />
        <Leadership />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

