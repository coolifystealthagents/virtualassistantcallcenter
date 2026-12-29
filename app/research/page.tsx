import { Header, Footer, PageHero } from "../components";
import { getContent } from "../content";
import { CTA } from "../components";

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

export const metadata = {
  title: "Research",
  description: "Research notes about Philippines-based staffing and operations.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: "Research",
    description: "Research notes about Philippines-based staffing and operations.",
    url: "/research",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Virtual Assistant Call Center research library" }],
  },
};

export default function Research() {
  const posts = getContent("research");
  const [featured, ...rest] = posts;

  if (!posts.length) return <><Header/><main><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/call-center-decisions-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(63, 61, 56);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/call-center-decisions-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Anton, Impact, 'Arial Narrow', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Call center decisions: 68.3% of service reps make decisions daily</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/which-calls-can-a-virtual-receptionist-handle-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(63, 61, 56);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/which-calls-can-a-virtual-receptionist-handle-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Anton, Impact, 'Arial Narrow', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which calls can a virtual receptionist handle?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div style={{maxWidth:1080,margin:"0 auto",padding:"60px 5% 0"}}><h1 style={{fontSize:"clamp(34px,5vw,56px)",lineHeight:1.17}}>Research</h1><p style={{marginTop:18,fontSize:18,lineHeight:1.6}}>For 50 minutes a month, PATLive listed $99 and Ruby listed $255. We checked six plans to see how the cost changes with use.</p></div><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/virtual-receptionist-pricing\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(63, 61, 56);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/virtual-receptionist-pricing.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Anton, Impact, 'Arial Narrow', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Virtual receptionist pricing for busy and quiet months</strong><span>Read the study &rarr;</span></span></a></div>"}} /></main><Footer/></>;
return (
    <>
      <Header />
      <main id="main-content" className="vx-index"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/call-center-decisions-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(63, 61, 56);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/call-center-decisions-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Anton, Impact, 'Arial Narrow', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Call center decisions: 68.3% of service reps make decisions daily</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/which-calls-can-a-virtual-receptionist-handle-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(63, 61, 56);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/which-calls-can-a-virtual-receptionist-handle-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Anton, Impact, 'Arial Narrow', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which calls can a virtual receptionist handle?</strong><span>Read the study &rarr;</span></span></a></div>"}}/>
        <PageHero
          label="Research library"
          title={<>Evidence for better call decisions.</>}
          lead="Sourced notes on call operations, service workflows, staffing, and the controls behind a reliable handoff."
          artTitle="Evidence over guesswork."
          artNote="Sourced call operations notes"
          actions={<a className="vx-btn vx-btn--orange" href="/contact-us">Talk through the findings ↗</a>}
        /><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/virtual-receptionist-pricing\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(63, 61, 56);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/virtual-receptionist-pricing.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Anton, Impact, 'Arial Narrow', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Virtual receptionist pricing for busy and quiet months</strong><span>Read the study &rarr;</span></span></a></div>"}} />

        <section className="vx-section">
          <div className="vx-container">
            <div className="vx-toolbar">
              <p>Each note pairs a source review with the operating implication for a call team.</p>
              <span>{posts.length} research briefs</span>
            </div>

            {featured ? (
              <a className="vx-feature" href={`/research/${featured.slug}`} data-reveal>
                <div className="vx-feature-media">
                  <img src={featured.image} alt={featured.imageAlt} loading="eager" />
                </div>
                <div className="vx-feature-copy">
                  <span className="vx-post-meta">Featured research · {featured.category}</span>
                  <h2>{featured.title}</h2>
                  <p>{featured.description}</p>
                  <span className="vx-post-meta" style={{ color: "#8f8b81" }}>Published {formatDate(featured.published)}</span>
                  <span className="vx-link" style={{ marginTop: 20 }}>Read the brief</span>
                </div>
              </a>
            ) : null}

            <div className="vx-post-grid">
              {rest.map((post) => (
                <a className="vx-post" href={`/research/${post.slug}`} key={post.slug}>
                  <div className="vx-post-media">
                    <img src={post.image} alt={post.imageAlt} loading="lazy" />
                    <span>{post.category}</span>
                  </div>
                  <div className="vx-post-body">
                    <span className="vx-post-meta">{formatDate(post.published)}</span>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <span className="vx-link">Read brief</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
