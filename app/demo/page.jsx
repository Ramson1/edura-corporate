import {
  RiCheckDoubleLine,
  RiCompass3Line,
  RiMailLine,
  RiQuestionAnswerLine,
  RiWhatsappLine,
} from "react-icons/ri";
import LiveDemoCTA from "../../components/site/LiveDemoCTA";
import PageHero from "../../components/site/PageHero";
import DemoForm from "../../components/site/DemoForm";
import Reveal from "../../components/site/Reveal";
import SectionHeading from "../../components/site/SectionHeading";
import { SITE, whatsappUrl } from "../../lib/site";

const NEXT_STEPS = [
  ["01", "We receive your details on WhatsApp and review the school context."],
  ["02", "We contact you to understand your priorities and arrange the demo."],
  ["03", "You see the platform mapped to your school's workflows and decide the next step."],
];

const EXPECT = [
  {
    icon: RiCompass3Line,
    title: "Mapped to your school",
    body: "Not a generic slide deck. We walk through the fees, attendance, results and operations that matter to your team.",
  },
  {
    icon: RiQuestionAnswerLine,
    title: "Honest scope",
    body: "We discuss what fits, what does not, and what implementation actually involves before you commit to anything.",
  },
  {
    icon: RiCheckDoubleLine,
    title: "A clear next step",
    body: "No pressure. You leave with a better understanding of the platform and the decision in front of your school.",
  },
];

export const metadata = {
  title: "Request a Demo",
  description:
    "Request a personalised Edura demonstration. Your request is prepared as a WhatsApp message for direct follow-up.",
};

export default function DemoPage() {
  return (
    <>
      <PageHero
        kicker="Request a demo"
        title="See Edura with your school's real workflows."
        body="Tell us a little about your school. The demo request is prepared as a WhatsApp message so the Edura team can follow up personally, understand your context and arrange a useful walkthrough."
        primary={{ href: "#demo-form", label: "Start my request" }}
        secondary={{ href: "/contact", label: "Contact the team" }}
      />

      <section className="section">
        <div className="container demo-layout">
          <Reveal>
            <DemoForm />
          </Reveal>

          <Reveal delay={0.08}>
            <aside className="demo-side">
              <div className="demo-side-card">
                <h3>Prefer WhatsApp directly?</h3>
                <p>Start a conversation with our sales team now. No form required.</p>
                <a
                  href={whatsappUrl("Hello Edura, I would like to speak with a sales representative about my school.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <RiWhatsappLine /> {SITE.whatsappDisplay}
                </a>
              </div>

              <div className="demo-side-card demo-side-card--light">
                <h3>Official email</h3>
                <p>Send a detailed brief and we will respond from the Edura team.</p>
                <a href={`mailto:${SITE.email}`}>
                  <RiMailLine /> {SITE.email}
                </a>
              </div>

              <div className="demo-next">
                <h3>What happens next</h3>
                {NEXT_STEPS.map(([number, text]) => (
                  <div className="demo-next-row" key={number}>
                    <span>{number}</span>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <LiveDemoCTA />

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            align="center"
            kicker="The walkthrough"
            title="A useful demo, not a generic sales call."
            body="The best demonstrations start with your school, not a feature list. Bring the questions your management team is already asking."
          />
          <div className="card-grid card-grid--3">
            {EXPECT.map((item) => {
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
        </div>
      </section>
    </>
  );
}
