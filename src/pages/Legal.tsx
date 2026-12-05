import { PageHero, Seo } from '../components/common'
import { INSURANCE_DISCLAIMER, MF_DISCLAIMER } from '../data/services'
import { site } from '../data/site'

export function Disclaimer() {
  return (
    <>
      <Seo title="Disclaimer" description={`Disclaimer for the ${site.name} website.`} />
      <PageHero title="Disclaimer" crumbs={[{ label: 'Disclaimer' }]} />
      <section className="section">
        <div className="container prose">
          <p>
            The information on this website is provided by {site.name} for general information only. It is not an offer, solicitation or
            recommendation to buy or sell any financial product, and it is not a substitute for advice specific to your circumstances.
          </p>
          <h2>Mutual funds</h2>
          <p>{MF_DISCLAIMER}</p>
          <h2>Insurance</h2>
          <p>{INSURANCE_DISCLAIMER}</p>
          <h2>Loans and fixed deposits</h2>
          <p>
            Loan approval, interest rates and charges are decided by the lending institution. Fixed deposit rates are set by the issuing bank
            or company and may change. Corporate fixed deposits are not covered by deposit insurance.
          </p>
          <h2>Calculators</h2>
          <p>
            Calculator results are estimates based on the inputs you enter and assumed rates of return. They are illustrative only, do not
            account for taxes, charges or market changes, and are not a promise or guarantee of returns.
          </p>
          <h2>Tax information</h2>
          <p>Tax laws and rates change from time to time. Please consult us for the provisions applicable to your case and year.</p>
          <h2>Contact</h2>
          <p>
            For any questions, write to <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={`tel:${site.phoneLinks[0]}`}>{site.phones[0]}</a>.
          </p>
        </div>
      </section>
    </>
  )
}

export function Privacy() {
  return (
    <>
      <Seo title="Privacy Policy" description={`How ${site.name} handles your personal information.`} />
      <PageHero title="Privacy Policy" crumbs={[{ label: 'Privacy Policy' }]} />
      <section className="section">
        <div className="container prose">
          <p>
            {site.name} respects your privacy. This policy explains what information we collect through this website and how we use it.
          </p>
          <h2>Information we collect</h2>
          <p>
            When you send an enquiry, we receive the details you enter: your name, mobile number, email address, the service you are interested
            in and your message. This website does not use advertising or tracking cookies.
          </p>
          <h2>How we use it</h2>
          <p>We use your details only to respond to your enquiry and to provide the services you ask for. We do not sell or rent your information.</p>
          <h2>Documents and financial information</h2>
          <p>
            Documents and financial information you share with us for our services are kept confidential and used only for that work, or where
            the law requires us to disclose them.
          </p>
          <h2>Third-party services</h2>
          <p>
            Enquiry forms are delivered to us by email through a form-processing service. The office map is provided by Google Maps, and the
            WhatsApp button opens WhatsApp. These services have their own privacy policies.
          </p>
          <h2>Your choices</h2>
          <p>
            To correct or delete the information you have shared with us, write to <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </section>
    </>
  )
}
