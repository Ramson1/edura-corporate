import Link from "next/link";
import {
  RiArrowRightLine,
  RiApps2Line,
  RiBankCardLine,
  RiCheckLine,
  RiGlobalLine,
  RiInformationLine,
  RiLineChartLine,
  RiLock2Line,
  RiShieldCheckLine,
  RiTimeLine,
} from "react-icons/ri";
import BrowserFrame from "../components/site/BrowserFrame";
import ContactCTA from "../components/site/ContactCTA";
import ImplementationSection from "../components/site/ImplementationSection";
import LiveDemoCTA from "../components/site/LiveDemoCTA";
import ProductTabs from "../components/site/ProductTabs";
import Reveal, { Stagger, StaggerItem } from "../components/site/Reveal";
import SectionHeading from "../components/site/SectionHeading";
import SiteIcon from "../components/site/SiteIcon";
import WebsiteBand from "../components/site/WebsiteBand";
import {
  FINANCIAL_OUTCOMES,
  PROBLEMS,
  ROLES,
} from "../lib/site";

const PROOF = [
  {
    icon: RiApps2Line,
    title: "One connected system",
    body: "Finance, academics, operations and portals.",
  },
  {
    icon: RiBankCardLine,
    title: "One-time implementation",
    body: "No recurring software licence fee.",
  },
  {
    icon: RiGlobalLine,
    title: "Online and offline",
    body: "CBT and inventory keep working.",
  },
  {
    icon: RiShieldCheckLine,
    title: "Built for control",
    body: "Roles, permissions and audit trails.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-badge">
              <span className="hero-badge-dot" />
              School management, made simple
            </span>
            <h1>
              The <span>smarter</span> way to run your school.
            </h1>
            <p className="hero-lead">
              One connected system for fees, attendance, exams, inventory and parent
              communication — built to cut leakage, save staff time and help your school
              grow. A free custom website is included.
            </p>
            <div className="hero-actions">
              <Link href="/demo" className="btn btn-primary">
                Book a free demo <RiArrowRightLine />
              </Link>
              <Link href="/platform" className="btn btn-outline">
                Explore the platform
              </Link>
            </div>
            <div className="hero-checks">
              <span><RiCheckLine /> Free school website</span>
              <span><RiCheckLine /> No recurring licence</span>
              <span><RiCheckLine /> Online + offline</span>
            </div>
          </div>

          <div className="hero-visual">
            <BrowserFrame
              src="/screens/admin-dashboard.png"
              alt="Edura admin dashboard with school notifications, parent enquiries and daily totals"
              url="admin.edura.online"
              priority
              sizes="(max-width: 900px) 100vw, 55vw"
            />
            <div className="hero-free">
              <span className="hero-free-icon"><RiGlobalLine /></span>
              <div>
                <strong>Free custom school website</strong>
                <small>Included with every implementation</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="proof-strip">
        <div className="container proof-grid">
          {PROOF.map((item) => {
            const Icon = item.icon;
            return (
              <div className="proof-item" key={item.title}>
                <span className="proof-icon"><Icon /></span>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.body}</small>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="The hidden cost"
            title="How much is fragmented school management costing you?"
            body="The biggest losses rarely announce themselves. They hide in printing budgets, manual records, untracked resources and payments that are difficult to reconcile."
          />
          <Stagger className="card-grid card-grid--3">
            {PROBLEMS.map((problem, index) => (
              <StaggerItem key={problem.title}>
                <div className="info-card">
                  <div className="card-topline">
                    <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="tag">{problem.impact}</span>
                  </div>
                  <h3>{problem.title}</h3>
                  <p>{problem.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.06}>
            <div className="section-footnote">
              <RiLineChartLine />
              <span>
                Every leak is money that could be funding teaching, facilities or
                growth. <Link href="/benefits">See the financial case →</Link>
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="One platform"
            title="Every part of your school, finally connected."
            body="Records, money, teaching and communication stop living in separate notebooks, spreadsheets and apps. Switch through the real product below."
          />
          <Reveal>
            <ProductTabs />
          </Reveal>

          <div className="feature-stack">
            <div className="feature-row">
              <Reveal className="feature-copy">
                <span className="eyebrow">Finance &amp; fees</span>
                <h2>Every naira accounted for.</h2>
                <p>
                  Fees, receipts, outstanding balances and parent payments live in one
                  record. Staff can see what has been paid, what is pending and what
                  needs follow-up — without rebuilding the term from notebooks.
                </p>
                <ul className="feature-list">
                  <li><RiCheckLine /> Record single and bulk payments, then print receipts</li>
                  <li><RiCheckLine /> Track balances by student, class, term and session</li>
                  <li><RiCheckLine /> Give parents online payment access and a full history</li>
                </ul>
                <Link href="/solutions#finance" className="text-link">
                  Explore finance &amp; fees <RiArrowRightLine />
                </Link>
              </Reveal>
              <Reveal delay={0.08} className="feature-media">
                <BrowserFrame
                  src="/screens/admin-payments.png"
                  alt="Edura full payment record showing receipts, terms and export options"
                  url="admin.edura.online/payments"
                  sizes="(max-width: 900px) 100vw, 55vw"
                />
                <div className="feature-media-note">
                  <RiShieldCheckLine /> Payment records, receipts and balances in one view.
                </div>
              </Reveal>
            </div>

            <div className="feature-row feature-row--reverse">
              <Reveal className="feature-copy">
                <span className="eyebrow">Attendance</span>
                <h2>Know who is in school — in real time.</h2>
                <p>
                  Students and staff check in with QR ID cards or manual entry. Every
                  check-in flows into the same system that holds academic and parent
                  records, so there is no second register to reconcile.
                </p>
                <ul className="feature-list">
                  <li><RiCheckLine /> QR and manual sign-in / sign-out</li>
                  <li><RiCheckLine /> Daily student and staff attendance registers</li>
                  <li><RiCheckLine /> Term summaries for management and parents</li>
                </ul>
                <Link href="/solutions#attendance" className="text-link">
                  Explore attendance <RiArrowRightLine />
                </Link>
              </Reveal>
              <Reveal delay={0.08} className="feature-media">
                <BrowserFrame
                  src="/screens/attendance.png"
                  alt="Edura attendance page with QR check-in, manual entry and present-today list"
                  url="admin.edura.online/attendance"
                  sizes="(max-width: 900px) 100vw, 55vw"
                />
                <div className="feature-media-note">
                  <RiTimeLine /> One daily record, visible to the right people.
                </div>
              </Reveal>
            </div>

            <div className="feature-row">
              <Reveal className="feature-copy">
                <span className="eyebrow">Portals</span>
                <h2>One source of truth for staff, students and parents.</h2>
                <p>
                  Teachers work from scoped class and subject tools. Students see
                  results, assignments and notes. Parents see fees, attendance and
                  published results — without calling the office for every answer.
                </p>
                <ul className="feature-list">
                  <li><RiCheckLine /> Role-based staff workspaces and permissions</li>
                  <li><RiCheckLine /> Student results, assignments and learning materials</li>
                  <li><RiCheckLine /> Parent fee payments, history and attendance</li>
                </ul>
                <Link href="/platform" className="text-link">
                  See the full ecosystem <RiArrowRightLine />
                </Link>
              </Reveal>
              <Reveal delay={0.08} className="feature-media">
                <BrowserFrame
                  src="/screens/student-home.png"
                  alt="Edura student portal home page with results, fees and school updates"
                  url="student.edura.online"
                  sizes="(max-width: 900px) 100vw, 55vw"
                />
                <div className="feature-media-note">
                  <RiLock2Line /> The right information for the right person.
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <WebsiteBand />

      <LiveDemoCTA />

      <section className="section section--navy">
        <div className="container">
          <SectionHeading
            light
            align="center"
            kicker="More than savings"
            title="Protect the margin. Create room to grow."
            body="Edura is not only a cost-cutting tool. It gives the school a clearer view of money coming in, resources going out and the opportunities that sit between them."
          />
          <Stagger className="outcome-grid">
            {FINANCIAL_OUTCOMES.map((outcome) => (
              <StaggerItem key={outcome.title}>
                <div className="outcome-card">
                  <span className="tag">{outcome.metric}</span>
                  <h3>{outcome.title}</h3>
                  <p>{outcome.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.06}>
            <div className="outcome-note">
              <RiInformationLine />
              <span>
                These are intended outcomes, not guarantees. Edura does not publish
                invented savings percentages or promise a fixed profit uplift. Actual
                results depend on your school&apos;s operations and adoption.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="One ecosystem"
            title="Everyone connected. Everyone clear."
            body="Edura gives each person the information and tools they need — without giving away control of the school's records."
          />
          <Stagger className="card-grid card-grid--4">
            {ROLES.map((role) => (
              <StaggerItem key={role.title}>
                <div className="role-card">
                  <span className="icon-box icon-box--gold"><SiteIcon name={role.icon} /></span>
                  <h3>{role.title}</h3>
                  <p>{role.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <ImplementationSection />

      <ContactCTA />
    </>
  );
}
