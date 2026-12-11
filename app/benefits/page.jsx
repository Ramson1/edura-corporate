import {
  RiArrowRightLine,
  RiCheckLine,
  RiComputerLine,
  RiFileTextLine,
  RiLineChartLine,
  RiShoppingBag3Line,
  RiTimeLine,
  RiUserStarLine,
} from "react-icons/ri";
import BrowserFrame from "../../components/site/BrowserFrame";
import ContactCTA from "../../components/site/ContactCTA";
import ImplementationSection from "../../components/site/ImplementationSection";
import PageHero from "../../components/site/PageHero";
import Reveal from "../../components/site/Reveal";
import SavingsEstimator from "../../components/site/SavingsEstimator";
import SectionHeading from "../../components/site/SectionHeading";
import WebsiteBand from "../../components/site/WebsiteBand";

const BENEFITS = [
  {
    icon: RiFileTextLine,
    title: "Reduce operational expenses",
    body: "Digital records, receipts, attendance, results and admissions reduce printing, paper forms and repetitive administrative work.",
    label: "Lower overhead",
  },
  {
    icon: RiLineChartLine,
    title: "Improve fee collection visibility",
    body: "See what has been paid, what is pending and what is outstanding by student, class, term and session.",
    label: "Cash flow",
  },
  {
    icon: RiShoppingBag3Line,
    title: "Minimise inventory losses",
    body: "Track restocking, issue records, student collections and staff accountability for uniforms, textbooks and materials.",
    label: "Protect margin",
  },
  {
    icon: RiTimeLine,
    title: "Improve staff productivity",
    body: "Give teachers and administrators one workspace instead of repeated spreadsheets, notebooks and manual reports.",
    label: "Save hours",
  },
  {
    icon: RiComputerLine,
    title: "Reduce examination costs",
    body: "Online and offline CBT reduce dependence on printed examination questions, answer sheets and manual score entry.",
    label: "Lower exam spend",
  },
  {
    icon: RiUserStarLine,
    title: "Improve institutional management",
    body: "Centralized records and reporting help owners and administrators make decisions with current information.",
    label: "Better oversight",
  },
];

const MANAGEMENT_POINTS = [
  "Record single and bulk payments",
  "Manage fees by class, term and session",
  "Generate and print receipts",
  "Track outstanding balances",
  "Export payment reports",
  "Connect resource payments to inventory",
];

const PARENT_POINTS = [
  "View fees assigned to their children",
  "Pay online or submit a transfer request",
  "See a complete payment history",
  "Filter history by session and term",
  "View published results and attendance",
  "Receive school communication in one portal",
];

export const metadata = {
  title: "Financial Benefits",
  description:
    "See how Edura helps schools reduce operational costs, improve fee collection, control resources and build a growth channel.",
};

export default function BenefitsPage() {
  return (
    <>
      <PageHero
        kicker="Financial benefits"
        title="Make every school resource count."
        body="Edura is built to help schools protect their margins, collect faster and create new growth opportunities — without making promises that ignore the realities of running a school."
        primary={{ href: "/demo", label: "Book a free demo" }}
        secondary={{ href: "/solutions", label: "Explore the platform" }}
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="The financial case"
            title="Every saved cost is an opportunity for growth."
            body="This is not about small software features. It is about the money and time that disappear when school operations are fragmented."
          />
          <div className="benefit-grid">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <Reveal key={benefit.title}>
                  <div className="benefit-card">
                    <span className="icon-box"><Icon /></span>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.body}</p>
                    <small>{benefit.label}</small>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="feature-row">
            <Reveal className="feature-copy">
              <span className="eyebrow">Financial transparency</span>
              <h2>See the term clearly, before it ends.</h2>
              <p>
                A school should not have to reconstruct its financial position from
                notebooks, messages and paper receipts. Edura keeps the payment record
                searchable, exportable and ready for management review.
              </p>
              <ul className="feature-list">
                <li><RiCheckLine /> Every payment linked to a student, class, term and description</li>
                <li><RiCheckLine /> Receipts that can be printed or reissued without searching files</li>
                <li><RiCheckLine /> Term reports and exports for management and auditors</li>
              </ul>
              <a href="/solutions#finance" className="text-link">
                Explore finance &amp; fees <RiArrowRightLine />
              </a>
            </Reveal>
            <Reveal delay={0.08} className="feature-media">
              <BrowserFrame
                src="/screens/admin-payments.png"
                alt="Edura full payment record with payment rows, receipts and export"
                url="admin.edura.online/payments"
                sizes="(max-width: 900px) 100vw, 55vw"
              />
              <div className="feature-media-note">
                <RiLineChartLine /> Search, filter and export the school&apos;s payment record.
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="Expense estimator"
            title="Put a number on the baseline."
            body="Use the calculator to annualise the expenses you already know. It is a starting point for a more informed implementation conversation."
          />
          <Reveal>
            <SavingsEstimator />
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="Payment transparency"
            title="Know what has been paid. Know what is outstanding."
            body="The same payment record serves the bursary, the management team and the parent — without three different versions of the truth."
          />
          <div className="payment-split">
            <Reveal>
              <div className="payment-panel payment-panel--dark">
                <span className="panel-label">For school management</span>
                <h3>One financial record for the whole term.</h3>
                <ul>
                  {MANAGEMENT_POINTS.map((point) => (
                    <li key={point}><RiCheckLine /> {point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="payment-panel">
                <span className="panel-label">For parents</span>
                <h3>Clarity at home, fewer office visits.</h3>
                <ul>
                  {PARENT_POINTS.map((point) => (
                    <li key={point}><RiCheckLine /> {point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <WebsiteBand />

      <ImplementationSection
        kicker="Pricing philosophy"
        title="Powerful school technology, without recurring software fees."
        body="The website and the platform are part of one implementation. We scope the school, configure the system and agree a one-time fee instead of adding another subscription to the school's monthly costs."
      />

      <ContactCTA />
    </>
  );
}
