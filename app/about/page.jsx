import {
  RiArrowRightLine,
  RiCheckLine,
  RiHeartLine,
  RiLightbulbLine,
  RiShieldCheckLine,
  RiTeamLine,
} from "react-icons/ri";
import ContactCTA from "../../components/site/ContactCTA";
import PageHero from "../../components/site/PageHero";
import Reveal from "../../components/site/Reveal";
import SectionHeading from "../../components/site/SectionHeading";
import { SITE } from "../../lib/site";

const VALUES = [
  ["Innovation", "Practical technology that solves real institutional problems."],
  ["Efficiency", "Less repetitive administration and more time for education."],
  ["Accountability", "Clear records and visibility over money, people and resources."],
  ["Accessibility", "Technology that works for schools, not only for perfect conditions."],
  ["Reliability", "Critical operations that keep working when the internet does not."],
  ["Continuous improvement", "A platform built to grow with the schools it serves."],
];

const PRINCIPLES = [
  {
    icon: RiHeartLine,
    title: "Child-first outcomes",
    body: "Better administration should ultimately create a better experience for learners.",
  },
  {
    icon: RiLightbulbLine,
    title: "Clarity over complexity",
    body: "Powerful systems should still feel understandable to the people using them.",
  },
  {
    icon: RiShieldCheckLine,
    title: "Trust earns adoption",
    body: "Role-based access and audit trails help schools feel safe with digital records.",
  },
  {
    icon: RiTeamLine,
    title: "Partnership, not handover",
    body: "Implementation is a guided process, not a download link and a manual.",
  },
];

export const metadata = {
  title: "About Edura",
  description:
    "Edura is a product of Black-Box Tech, built to simplify school operations, improve accountability and support institutional growth.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Edura"
        title="Transforming how schools operate, manage and grow."
        body="Edura is an education technology platform developed by Black-Box Tech to help schools simplify administration, improve accountability and build stronger institutions."
        primary={{ href: "/demo", label: "Talk to us" }}
        secondary={{ href: "/platform", label: "Explore the platform" }}
      />

      <section className="section">
        <div className="container">
          <div className="about-story">
            <Reveal>
              <span className="eyebrow">Why Edura exists</span>
              <h2>Schools should spend less time fighting administration.</h2>
              <p>
                We built Edura around a simple observation: many schools lose money,
                time and energy not because they lack effort, but because their
                operations are fragmented across paper, spreadsheets and disconnected
                tools.
              </p>
              <p>
                Edura brings those operations together. Finance, student records, staff
                work, examinations, attendance, inventory, parent engagement and the
                school&apos;s public website share one operational backbone.
              </p>
              <p>
                The goal is not technology for its own sake. The goal is a school that
                runs with more clarity, less leakage and more room to grow.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mission-card">
                <span className="panel-label">Our mission</span>
                <p>
                  To empower educational institutions with accessible, practical and
                  innovative technology that simplifies school operations and supports
                  sustainable institutional growth.
                </p>
                <div className="mission-rule" />
                <span className="panel-label">Our vision</span>
                <p>
                  To become a leading education technology platform transforming how
                  schools operate, manage resources and deliver educational services.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="values-grid">
            {VALUES.map(([title, body]) => (
              <Reveal key={title}>
                <div className="value-card">
                  <strong>{title}</strong>
                  <span>{body}</span>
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
            kicker="The company behind Edura"
            title="Built by people who care about how institutions actually run."
            body="Edura is a product of Black-Box Tech, a technology company focused on building digital solutions for practical business and institutional challenges."
          />
          <Reveal>
            <div className="company-band">
              <div>
                <span className="eyebrow">Black-Box Tech</span>
                <h2>Technology with a practical purpose.</h2>
                <p>
                  Edura is the education arm of our work: a platform shaped by the
                  realities of school administration, not by a generic software template.
                </p>
                <a href={`mailto:${SITE.email}`} className="text-link">
                  Talk to the team <RiArrowRightLine />
                </a>
              </div>
              <div className="company-points">
                {[
                  "Product thinking, not just code",
                  "Built for real operational constraints",
                  "Focused on measurable institutional value",
                  "Long-term partnership mindset",
                ].map((point) => (
                  <span key={point}><RiCheckLine /> {point}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="How we work"
            title="Principles that shape the product."
            body="These are the standards we use when deciding what to build, what to simplify and what to leave out."
          />
          <div className="principle-grid">
            {PRINCIPLES.map((principle) => {
              const Icon = principle.icon;
              return (
                <Reveal key={principle.title}>
                  <div className="principle-card">
                    <span className="icon-box icon-box--gold"><Icon /></span>
                    <h3>{principle.title}</h3>
                    <p>{principle.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA
        title="See how Edura would work in your school."
        subtitle="Book a walkthrough and we will map the platform to your current operations."
      />
    </>
  );
}
