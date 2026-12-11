import PageHero from "../../components/site/PageHero";
import { SITE } from "../../lib/site";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <PageHero
        kicker="Legal"
        title="Terms of Service"
        body="The terms that apply to this marketing website, and how they relate to a school's implementation agreement."
      />
      <article className="container legal">
        <p>Last updated: December 2026</p>
        <p>
          These terms describe use of the Edura marketing website. Use of the Edura platform
          by a school is governed by the implementation and service agreement agreed with
          that school.
        </p>
        <h2>Website content</h2>
        <p>
          The website describes Edura&apos;s capabilities for information and sales purposes.
          Product scope, module selection, customization, implementation timelines, support
          and service charges are confirmed in the applicable agreement.
        </p>
        <h2>No guarantee of results</h2>
        <p>
          References to savings, revenue opportunities or operational improvements describe
          the intended benefits of using the platform. They are not guarantees of financial
          outcomes. Actual results depend on the school&apos;s operations, adoption and
          circumstances.
        </p>
        <h2>Pricing</h2>
        <p>
          Edura uses a one-time implementation model rather than a recurring software
          subscription. The final implementation fee and any service-based items are agreed
          during onboarding.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </article>
    </>
  );
}
