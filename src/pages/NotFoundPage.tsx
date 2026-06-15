import ButtonLink from '../components/ButtonLink'

export default function NotFoundPage() {
  return (
    <section className="page-hero section">
      <div className="container not-found">
        <span className="eyebrow">404</span>
        <h1 className="split-heading split-heading--hero">
          <span className="split-heading__blue">Page not found</span>
          <span className="split-heading__white">return to the main site</span>
        </h1>
        <span className="heading-underline" aria-hidden="true" />
        <p>The page you were looking for is missing. Use the main navigation or head back to the homepage.</p>
        <ButtonLink to="/">Return home</ButtonLink>
      </div>
    </section>
  )
}
