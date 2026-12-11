import {
  RiMailLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "react-icons/ri";
import ContactForm from "../../components/site/ContactForm";
import PageHero from "../../components/site/PageHero";
import Reveal from "../../components/site/Reveal";
import { SITE, whatsappUrl } from "../../lib/site";

export const metadata = {
  title: "Contact Edura",
  description:
    "Contact the Edura sales team by WhatsApp, phone or the official email info@edura.us.ci.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact Edura"
        title="Talk to the people behind the platform."
        body="Whether you are exploring a school website, fee collection, CBT or the full Edura ecosystem, the fastest way to get a useful answer is to speak with our sales team directly."
        primary={{ href: "/demo", label: "Book a free demo" }}
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <div className="contact-card">
                <span className="icon-box"><RiWhatsappLine /></span>
                <h3>WhatsApp sales</h3>
                <p>Chat directly with the team. Best for quick questions, pricing and demo requests.</p>
                <a
                  href={whatsappUrl("Hello Edura, I would like to speak with a sales representative about my school.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE.whatsappDisplay}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="contact-card">
                <span className="icon-box"><RiMailLine /></span>
                <h3>Official email</h3>
                <p>Send a detailed school brief, partnership enquiry or implementation question.</p>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="contact-card">
                <span className="icon-box"><RiPhoneLine /></span>
                <h3>Phone</h3>
                <p>Speak with the Edura team during business hours.</p>
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container contact-split">
          <Reveal>
            <div>
              <span className="eyebrow">Tell us what you need</span>
              <h2>Start with the problem, not the software.</h2>
              <p>
                Tell us what is slowing your school down: fee reconciliation,
                examination costs, resource control, parent payments or your digital
                presence. We will point you to the right part of Edura.
              </p>
              <div className="contact-note">
                <strong>Official contact</strong>
                <span>{SITE.email}</span>
                <span>{SITE.whatsappDisplay}</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
