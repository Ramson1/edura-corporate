import Link from "next/link";
import {
  RiArrowRightLine,
  RiCheckLine,
  RiSparklingLine,
} from "react-icons/ri";
import BrowserFrame from "./BrowserFrame";

const POINTS = [
  "Custom school branding and content",
  "Admissions and enquiry forms",
  "Programmes, gallery and news pages",
  "Public CBT and portal links",
];

export default function WebsiteBand() {
  return (
    <section className="website-band" id="school-website">
      <div className="container">
        <div>
          <span className="free-pill"><RiSparklingLine /> Included free</span>
          <h2>A school website that works as an admissions engine.</h2>
          <p className="lead">
            Every Edura implementation includes a custom school website with your
            school&apos;s identity, programmes, gallery, news, admissions enquiries and
            portal links. It is a professional front door designed to turn attention
            into conversations.
          </p>
          <ul className="feature-list">
            {POINTS.map((point) => (
              <li key={point}><RiCheckLine /> {point}</li>
            ))}
          </ul>
          <Link href="/solutions#website" className="btn btn-gold">
            See the school website solution <RiArrowRightLine />
          </Link>
        </div>

        <div>
          <BrowserFrame
            src="/screens/school-website.png"
            alt="An Edura school website with a photo hero, programmes and admissions call to action"
            url="your-school.edura.online"
            sizes="(max-width: 900px) 100vw, 55vw"
          />
          <div className="browser-caption">
            <strong>Your school. Your identity.</strong>
            <span>Hosted, connected and included with implementation.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
