import Image from "next/image";
import {
  RiCheckLine,
  RiGlobalLine,
  RiShieldCheckLine,
  RiTimeLine,
} from "react-icons/ri";
import ContactCTA from "../../components/site/ContactCTA";
import ImplementationSection from "../../components/site/ImplementationSection";
import PageHero from "../../components/site/PageHero";
import ProductTabs from "../../components/site/ProductTabs";
import Reveal from "../../components/site/Reveal";
import SectionHeading from "../../components/site/SectionHeading";
import SiteIcon from "../../components/site/SiteIcon";
import {
  PLATFORM_APPS,
  ROLES,
  TRUST_POINTS,
} from "../../lib/site";

const APP_IMAGES = {
  "Admin dashboard": { src: "/screens/admin-dashboard.png", alt: "Edura admin dashboard" },
  "Student portal": { src: "/screens/student-home.png", alt: "Edura student portal" },
  "Staff portal": { src: "/screens/staff-home.png", alt: "Edura staff portal" },
  Attendance: { src: "/screens/attendance.png", alt: "Edura attendance workspace" },
  "Offline CBT": { src: "/screens/cbt.png", alt: "Edura offline CBT exam room" },
  Inventory: { src: "/screens/inventory.png", alt: "Edura inventory desktop app" },
};

export const metadata = {
  title: "Platform",
  description:
    "Explore the Edura ecosystem: admin dashboard, student portal, staff portal, attendance, offline CBT, inventory and school websites.",
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        kicker="Platform"
        title="One connected school ecosystem."
        body="Edura is not one screen with a long feature list. It is a connected set of applications for the people who run, teach, learn and pay — sharing records, permissions and a common operational backbone."
        primary={{ href: "/demo", label: "Book a free demo" }}
        secondary={{ href: "/solutions", label: "See the solutions" }}
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="Product tour"
            title="Look inside the platform."
            body="These are real screens from the Edura ecosystem. Switch between the dashboard, finance, attendance, results, staff workspaces, inventory and offline CBT."
          />
          <Reveal>
            <ProductTabs />
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="The ecosystem"
            title="Every major school operation, in one place."
            body="Each application can be understood on its own, but the value comes from the connections between them."
          />
          <div className="app-grid">
            {PLATFORM_APPS.map((app) => {
              const image = APP_IMAGES[app.title];
              return (
                <Reveal key={app.title}>
                  <div className="app-card">
                    <div className="app-thumb">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={1440}
                        height={900}
                        sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                      />
                    </div>
                    <div className="app-body">
                      <span className="tag tag--blue">{app.tag}</span>
                      <h3>{app.title}</h3>
                      <p>{app.body}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="One platform, multiple users"
            title="The right information for the right person."
            body="Role-based access keeps the school's records useful without making everything visible to everyone."
          />
          <div className="card-grid card-grid--4">
            {ROLES.map((role) => (
              <Reveal key={role.title}>
                <div className="role-card">
                  <span className="icon-box icon-box--gold"><SiteIcon name={role.icon} /></span>
                  <h3>{role.title}</h3>
                  <p>{role.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="Online + offline"
            title="Cloud records when connected. Critical operations when not."
            body="The platform is designed around the reality of schools, not the assumption of perfect internet."
          />
          <div className="offline-grid">
            <Reveal>
              <div className="offline-panel offline-panel--navy">
                <div className="offline-head">
                  <span className="offline-panel-icon"><RiGlobalLine /></span>
                  Online operations
                </div>
                <ul>
                  <li><RiCheckLine /> Centralized school records and reporting</li>
                  <li><RiCheckLine /> Online CBT and result access</li>
                  <li><RiCheckLine /> Parent fee payments and history</li>
                  <li><RiCheckLine /> Portals, messages and announcements</li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="offline-panel">
                <div className="offline-head">
                  <span className="offline-panel-icon"><RiTimeLine /></span>
                  Offline operations
                </div>
                <ul>
                  <li><RiCheckLine /> Local inventory storage on the desktop app</li>
                  <li><RiCheckLine /> Offline CBT examination delivery</li>
                  <li><RiCheckLine /> Encrypted exam content and attempt recovery</li>
                  <li><RiCheckLine /> Queued synchronization when connectivity returns</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="Trust &amp; security"
            title="Built with institutional control in mind."
            body="Schools are responsible for sensitive records. Edura separates access by role and keeps important actions accountable."
          />
          <div className="trust-grid">
            {TRUST_POINTS.map((point) => (
              <div className="trust-chip" key={point}>
                <RiShieldCheckLine /> {point}
              </div>
            ))}
          </div>
          <Reveal delay={0.06}>
            <div className="section-footnote">
              <RiShieldCheckLine />
              <span>
                No claim of a specific certification, guaranteed uptime or regulatory
                compliance is made here. Security, backup and data-handling arrangements
                are confirmed in the school&apos;s implementation agreement.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <ImplementationSection />

      <ContactCTA />
    </>
  );
}
