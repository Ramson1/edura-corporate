import Link from "next/link";
import {
  RiArrowRightLine,
  RiCheckLine,
} from "react-icons/ri";
import BrowserFrame from "../../components/site/BrowserFrame";
import ContactCTA from "../../components/site/ContactCTA";
import PageHero from "../../components/site/PageHero";
import Reveal from "../../components/site/Reveal";
import SiteIcon from "../../components/site/SiteIcon";
import { SOLUTION_CATEGORIES } from "../../lib/site";

const ICONS = {
  finance: "finance",
  cbt: "cbt",
  attendance: "attendance",
  inventory: "inventory",
  academics: "staff",
  administration: "dashboard",
  parents: "parent",
  website: "website",
};

const VISUALS = {
  finance: {
    src: "/screens/admin-payments.png",
    alt: "Edura full payment record with receipts and export",
    url: "admin.edura.online/payments",
  },
  cbt: {
    src: "/screens/cbt.png",
    alt: "Edura offline CBT exam room",
    url: "exam room · local",
  },
  attendance: {
    src: "/screens/attendance.png",
    alt: "Edura attendance with QR and manual check-in",
    url: "admin.edura.online/attendance",
  },
  inventory: {
    src: "/screens/inventory.png",
    alt: "Edura inventory desktop app stock view",
    url: "inventory · desktop",
  },
  academics: {
    src: "/screens/staff-lessons.png",
    alt: "Edura staff portal lesson plans",
    url: "staff.edura.online/lesson-plans",
  },
  administration: {
    src: "/screens/admin-students.png",
    alt: "Edura student records in the admin dashboard",
    url: "admin.edura.online/students",
  },
  parents: {
    src: "/screens/student-home.png",
    alt: "Edura student and parent portal home",
    url: "student.edura.online",
  },
  website: {
    src: "/screens/school-website.png",
    alt: "A custom Edura school website with admissions call to action",
    url: "your-school.edura.online",
  },
};

export const metadata = {
  title: "Solutions",
  description:
    "A connected set of solutions for school finance, CBT, attendance, inventory, academics, administration, parents and school websites.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        kicker="Solutions"
        title="Built around the problems that cost schools money."
        body="Edura is not a list of disconnected features. Each part of the platform exists to solve a real operational or financial problem — and to make the school easier to run."
        primary={{ href: "/demo", label: "Book a free demo" }}
        secondary={{ href: "/benefits", label: "See the financial case" }}
      />

      <section className="section">
        <div className="container">
          <div className="solutions-nav" aria-label="Solution sections">
            {SOLUTION_CATEGORIES.map((item) => (
              <a key={item.id} href={`#${item.id}`}>{item.label}</a>
            ))}
          </div>

          <div className="solution-list">
            {SOLUTION_CATEGORIES.map((item, index) => {
              const visual = VISUALS[item.id];
              return (
                <article className="solution-row" id={item.id} key={item.id}>
                  <Reveal className="solution-copy">
                    <span className="solution-kicker">
                      <SiteIcon name={ICONS[item.id]} /> {item.kicker}
                    </span>
                    <h2>{item.title}</h2>
                    <p>{item.body}</p>
                    <div className="solution-points">
                      {item.points.map((point) => (
                        <span key={point}><RiCheckLine /> {point}</span>
                      ))}
                    </div>
                    <div className="solution-benefit">{item.benefit}</div>
                  </Reveal>
                  <Reveal delay={0.06} className="solution-media">
                    <BrowserFrame
                      src={visual.src}
                      alt={visual.alt}
                      url={visual.url}
                      priority={index === 0}
                      sizes="(max-width: 900px) 100vw, 55vw"
                    />
                  </Reveal>
                </article>
              );
            })}
          </div>

          <div className="solutions-bottom">
            <p>Not sure which part of Edura fits your school first?</p>
            <Link href="/demo" className="btn btn-primary">
              Talk to our team <RiArrowRightLine />
            </Link>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
