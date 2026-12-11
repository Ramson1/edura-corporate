import Link from "next/link";
import {
  RiArrowRightLine,
  RiCheckLine,
  RiQuestionLine,
} from "react-icons/ri";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { IMPLEMENTATION_STEPS } from "../../lib/site";

export default function ImplementationSection({
  id = "implementation",
  kicker = "Getting started",
  title = "A guided implementation, not a software handover.",
  body = "We start with how your school actually runs, then configure the platform around it. Your team is not left alone with a login and a manual.",
}) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <SectionHeading kicker={kicker} title={title} body={body} />

        <div className="start-grid">
          <Reveal>
            <div className="steps">
              {IMPLEMENTATION_STEPS.map((step, index) => (
                <div className="step" key={step.title}>
                  <span className="step-num">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="start-foot">
              <RiQuestionLine />
              <span>Questions about scope, data or offline use?</span>
              <Link href="/faq" className="text-link">Read the FAQ <RiArrowRightLine /></Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="pricing-card">
              <span className="free-pill">The Edura model</span>
              <h3>One implementation. No recurring software licence.</h3>
              <p>
                Schools pay a one-time implementation fee based on size,
                configuration and integration needs. The custom school website is
                included.
              </p>
              <ul className="feature-list">
                <li><RiCheckLine /> Platform configuration</li>
                <li><RiCheckLine /> Student and staff onboarding</li>
                <li><RiCheckLine /> Free custom school website</li>
                <li><RiCheckLine /> Initial implementation support</li>
              </ul>
              <Link href="/demo" className="btn btn-gold">
                Request an implementation assessment <RiArrowRightLine />
              </Link>
              <p className="pricing-note">
                ID cards and result scratch cards are service-based items, quoted
                separately during onboarding. Support and optional services are agreed
                in your implementation terms.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
