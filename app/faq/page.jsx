import ContactCTA from "../../components/site/ContactCTA";
import FaqAccordion from "../../components/site/FaqAccordion";
import PageHero from "../../components/site/PageHero";
import Reveal from "../../components/site/Reveal";

export const metadata = {
  title: "FAQ",
  description:
    "Answers about Edura pricing, implementation, school websites, access, data and online or offline operations.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        kicker="FAQ"
        title="The questions school owners ask before they decide."
        body="Straight answers about pricing, implementation, school websites, data access and how Edura works in real school conditions."
        primary={{ href: "/demo", label: "Book a free demo" }}
        secondary={{ href: "/contact", label: "Contact the team" }}
      />
      <section className="section">
        <div className="container">
          <Reveal>
            <FaqAccordion />
          </Reveal>
        </div>
      </section>
      <ContactCTA
        title="Still have a question?"
        subtitle="Tell us what your school needs and we will give you a direct answer."
      />
    </>
  );
}
