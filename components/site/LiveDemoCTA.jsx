import Link from "next/link";
import { RiArrowRightLine, RiWhatsappLine } from "react-icons/ri";
import { demoAccessUrl } from "../../lib/site";

export default function LiveDemoCTA() {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="demo-banner">
          <div className="demo-banner-copy">
            <span className="eyebrow">Try it yourself</span>
            <h2>Open the live demos or download the portable apps.</h2>
            <p>
              Explore the admin, student and staff portals, the demo school
              website, or run Inventory and Offline CBT directly from a Windows
              laptop. Demo logins are created by our team on WhatsApp.
            </p>
          </div>
          <div className="demo-banner-actions">
            <Link href="/demo-apps" className="btn btn-primary">
              Explore live demos <RiArrowRightLine />
            </Link>
            <a
              href={demoAccessUrl("the Edura demo apps")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <RiWhatsappLine /> Request a test login
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
