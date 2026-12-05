import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { PageHero, Seo } from '../components/common'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you are looking for could not be found." />
      <PageHero eyebrow="404" title="Page not found">
        The page you are looking for may have moved. Let us take you somewhere useful.
      </PageHero>
      <section className="section">
        <div className="container center">
          <Link to="/" className="btn btn--green">Back to Home <ArrowRight size={18} aria-hidden /></Link>{' '}
          <Link to="/contact" className="btn btn--outline">Contact Us</Link>
        </div>
      </section>
    </>
  )
}
