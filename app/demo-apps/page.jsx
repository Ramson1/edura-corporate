import Image from "next/image";
import Link from "next/link";
import {
  RiArrowRightLine,
  RiCheckLine,
  RiDownload2Line,
  RiExternalLinkLine,
  RiGlobalLine,
  RiInformationLine,
  RiLock2Line,
  RiQuestionAnswerLine,
  RiWhatsappLine,
} from "react-icons/ri";
import BrowserFrame from "../../components/site/BrowserFrame";
import ContactCTA from "../../components/site/ContactCTA";
import PageHero from "../../components/site/PageHero";
import Reveal from "../../components/site/Reveal";
import SectionHeading from "../../components/site/SectionHeading";
import SiteIcon from "../../components/site/SiteIcon";
import {
  DEMO_DOWNLOADS,
  DEMO_RELEASE_PAGE,
  DEMO_WEBSITE,
  LIVE_DEMOS,
  demoAccessUrl,
} from "../../lib/site";

const EXPLORE = [
  {
    icon: RiGlobalLine,
    title: "Open a web portal",
    body:
      "Use a test login to explore the admin, student or staff experience, or open the public demo school website.",
  },
  {
    icon: RiDownload2Line,
    title: "Run a portable app",
    body:
      "Download Inventory or Offline CBT and open it directly on a Windows laptop. No installation needed.",
  },
  {
    icon: RiQuestionAnswerLine,
    title: "Book a guided walkthrough",
    body:
      "Want the story behind the screens? Request a demo and we will map Edura to your school's workflows.",
  },
];

export const metadata = {
  title: "Live Demo Apps",
  description:
    "Open the live Edura admin, student and staff portals and demo school website, or download the portable Inventory, Offline CBT and Attendance apps. Demo accounts are created by the Edura team on WhatsApp.",
};

export default function DemoAppsPage() {
  return (
    <>
      <PageHero
        kicker="Live demo"
        title="Try Edura before the sales call."
        body="Open the live portals and demo school website, download the portable apps and explore at your own pace. Demo logins are created by our team on WhatsApp so your trial stays controlled."
        primary={{ href: "#demo-access", label: "Request a test login" }}
        secondary={{ href: "/contact", label: "Talk to the team" }}
      />

      <section className="section">
        <div className="container">
          <div className="demo-notice" id="demo-access">
            <span className="demo-notice-icon"><RiWhatsappLine /></span>
            <div className="demo-notice-copy">
              <strong>Live portals need a demo login.</strong>
              <p>
                Message our team on WhatsApp and we will create a temporary
                admin, staff or student test account for you. Accounts are set up
                manually; please use sample data only.
              </p>
            </div>
            <a
              href={demoAccessUrl("the Admin, Student and Staff portals")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Chat with an admin on WhatsApp <RiArrowRightLine />
            </a>
          </div>

          <SectionHeading
            align="center"
            kicker="Web portals"
            title="Open a live Edura portal."
            body="Each card opens the real portal in a new tab. Request a test login from the Edura team before signing in."
          />

          <div className="app-grid">
            {LIVE_DEMOS.map((app) => (
              <Reveal key={app.id}>
                <div className="app-card demo-live-card">
                  <div className="app-thumb">
                    <Image
                      src={app.image}
                      alt={app.alt}
                      width={1440}
                      height={900}
                      sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    />
                  </div>
                  <div className="app-body">
                    <div className="demo-card-top">
                      <span className="tag tag--blue">{app.tag}</span>
                      <span className="demo-live-pill">Live</span>
                    </div>
                    <h3>{app.title}</h3>
                    <p>{app.body}</p>
                    <ul className="demo-points">
                      {app.points.map((point) => (
                        <li key={point}><RiCheckLine /> {point}</li>
                      ))}
                    </ul>
                    <div className="demo-card-actions">
                      <a
                        href={app.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        {app.action} <RiExternalLinkLine />
                      </a>
                      <a
                        href={demoAccessUrl(`the ${app.title}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        <RiWhatsappLine /> Request login
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="demo-website">
              <div className="demo-website-copy">
                <span className="tag tag--green">No login needed</span>
                <h3>See the school website that comes with the demo.</h3>
                <p>{DEMO_WEBSITE.body}</p>
                <ul className="demo-points">
                  {DEMO_WEBSITE.points.map((point) => (
                    <li key={point}><RiCheckLine /> {point}</li>
                  ))}
                </ul>
                <div className="demo-card-actions">
                  <a
                    href={DEMO_WEBSITE.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Open demo website <RiExternalLinkLine />
                  </a>
                  <Link href="/solutions#website" className="text-link">
                    See website solution <RiArrowRightLine />
                  </Link>
                </div>
              </div>
              <BrowserFrame
                src={DEMO_WEBSITE.image}
                alt={DEMO_WEBSITE.alt}
                url="web.edura.us.ci"
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
          </Reveal>

          <div className="demo-warning">
            <RiInformationLine />
            <span>
              These are live production portals connected to the Edura demo
              school. Please use sample data only — never enter real student,
              parent or payment information.
            </span>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="Offline &amp; mobile apps"
            title="Download the portable demos."
            body="Fastest for a sales visit: download, open and start. The Windows apps run without installation; the attendance app installs on Android."
          />

          <div className="demo-downloads">
            {DEMO_DOWNLOADS.map((item) => (
              <Reveal key={item.id}>
                <div className="download-card">
                  <div className="download-card-top">
                    <span className="icon-box icon-box--gold">
                      <SiteIcon name={item.icon} />
                    </span>
                    <span className="tag tag--blue">{item.platform}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <div className="download-meta">
                    <span>{item.version}</span>
                    <span>{item.size}</span>
                  </div>
                  <div className="download-actions">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      {item.action} <RiDownload2Line />
                    </a>
                    {item.installerHref ? (
                      <a
                        href={item.installerHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="download-secondary"
                      >
                        {item.installerLabel}
                      </a>
                    ) : null}
                    {item.secondaryHref ? (
                      <a
                        href={item.secondaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="download-secondary"
                      >
                        {item.secondaryLabel}
                      </a>
                    ) : null}
                  </div>
                  <small className="download-note">{item.note}</small>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="demo-download-note">
            <RiLock2Line />
            <span>
              Windows may show a SmartScreen warning because the apps are not
              code-signed. Choose <strong>More info → Run anyway</strong> to
              continue. All downloads are hosted on the public{" "}
              <a href={DEMO_RELEASE_PAGE} target="_blank" rel="noopener noreferrer">
                Edura demo release page
              </a>.
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="Before you start"
            title="Three ways to explore."
            body="Use a web portal for the connected experience, a portable app for an offline demo, or ask us to walk your team through it."
          />
          <div className="card-grid card-grid--3">
            {EXPLORE.map((item) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title}>
                  <div className="info-card">
                    <span className="icon-box"><Icon /></span>
                    <h3 style={{ marginTop: 16 }}>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="demo-back-link">
            <Link href="/demo" className="text-link">
              Prefer a guided walkthrough? Request a demo <RiArrowRightLine />
            </Link>
          </div>
        </div>
      </section>

      <ContactCTA
        title="Want us to walk your team through it?"
        subtitle="We will map the live demos to your school's fees, attendance, results and operations."
      />
    </>
  );
}
