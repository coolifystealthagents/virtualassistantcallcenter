import ServiceOverview from "./ServiceOverview";
import { Footer, Header, JsonLd } from '../components';
import { site } from '../data';
import { fleetServices } from '../fleet-content';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Philippines Call Support Services',
  description: 'Compare Philippines-based call answering, appointment setting, lead intake, follow-up, quality assurance, and reporting services.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Philippines Call Support Services',
    description: 'Choose a focused call support lane with defined inputs, outputs, boundaries, and manager-owned exceptions.',
    url: '/services',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Virtual Assistant Call Center service lanes' }],
  },
};

const itemList = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Philippines call support services',
  url: `${site.url}/services`,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: fleetServices.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: service.title,
      url: `${site.url}/services/${service.slug}`,
    })),
  },
};

export default function Services() {
  return (<><span hidden data-typography-page="services" />
    <Header />
    <main id="main-content" className="vx-page">
      <JsonLd data={itemList} />
      <ServiceOverview extra={<section className="vx-section vx-section--white">
          <div className="vx-contact-team-grid vx-container">
            <figure>
              <img src="/stealth-agents-team.jpg" alt="Stealth Agents team at the Bacolod office" width="953" height="540" loading="lazy" />
              <figcaption><img src="/stealth-agents-logo-black.png" alt="Stealth Agents" width="149" height="50" /><span>Official team · Bacolod</span></figcaption>
            </figure>
            <div>
              <p className="vx-eyebrow">Delivery environment</p>
              <h2>Supported by the Stealth Agents team.</h2>
              <p>The parent team provides the recruiting and support environment behind these Philippines-based call services. Your written workflow remains the source of truth for daily execution.</p>
              <p>Your manager keeps approvals, policy decisions, and sensitive exceptions. The specialist owns the agreed calls, notes, and handoff.</p>
              <a className="vx-link" href="https://stealthagents.com/our-team/" target="_blank" rel="noopener noreferrer">Meet the official team ↗</a>
              <div className="vx-proof-facts">
                <div><strong>Philippines only</strong><span>Recruiting, employment, and support stay in-country.</span></div>
                <div><strong>Written lane</strong><span>Your script and routing rules remain the source of truth.</span></div>
                <div><strong>Manager owned</strong><span>Policy, pricing, and sensitive exceptions stay with you.</span></div>
              </div>
            </div>
          </div>
        </section>} />
    </main>
    <Footer />
  </>);
}
