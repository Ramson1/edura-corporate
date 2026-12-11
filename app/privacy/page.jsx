import PageHero from "../../components/site/PageHero";
import { SITE } from "../../lib/site";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        kicker="Legal"
        title="Privacy Policy"
        body="How information submitted through this website is handled, and how school data is treated during implementation."
      />
      <article className="container legal">
        <p>Last updated: December 2026</p>
        <p>
          Edura is a product of {SITE.company}. This page explains how information submitted
          through this website is handled. It should be read together with the privacy and
          data-handling terms agreed with an individual school during implementation.
        </p>
        <h2>Information we collect</h2>
        <p>
          When you contact us or request a demo, you may provide your name, school name,
          role, email address, phone number, approximate student population and details
          about what you would like to improve.
        </p>
        <h2>How it is used</h2>
        <ul>
          <li>To respond to your enquiry and arrange a demonstration.</li>
          <li>To understand your school&apos;s needs and prepare a relevant discussion.</li>
          <li>To follow up on a request you initiated.</li>
        </ul>
        <h2>WhatsApp requests</h2>
        <p>
          Demo and contact forms prepare a message that opens in WhatsApp. The message is
          only sent when you press send inside WhatsApp. WhatsApp&apos;s own privacy terms
          apply to that conversation.
        </p>
        <h2>School data</h2>
        <p>
          Student, parent and staff records belong to the school. Access, storage, backup,
          retention and deletion arrangements are governed by the school&apos;s
          implementation and service agreement.
        </p>
        <h2>Contact</h2>
        <p>
          For privacy questions, contact <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </article>
    </>
  );
}
