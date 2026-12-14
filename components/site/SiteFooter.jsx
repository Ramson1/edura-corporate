import Link from "next/link";
import Image from "next/image";
import {
  RiMailLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "react-icons/ri";
import { SITE, whatsappUrl } from "../../lib/site";

const explore = [
  ["Solutions", "/solutions"],
  ["Platform", "/platform"],
  ["Live demo apps", "/demo-apps"],
  ["Benefits", "/benefits"],
  ["School websites", "/solutions#website"],
  ["How it works", "/platform#implementation"],
];

const company = [
  ["About Edura", "/about"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
  ["Book a demo", "/demo"],
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <Image className="brand-mark" src="/logo.png" alt="" width={43} height={43} />
              <span className="brand-text">
                <strong>EDURA</strong>
                <small>School management ecosystem</small>
              </span>
            </Link>
            <p>
              One connected system for school finance, academics, attendance,
              operations and parent engagement — with a free custom school website
              included.
            </p>
            <span className="footer-tagline">{SITE.tagline}</span>
          </div>

          <div className="footer-links">
            <div>
              <h3>Explore</h3>
              {explore.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </div>
            <div>
              <h3>Company</h3>
              {company.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </div>
            <div>
              <h3>Contact</h3>
              <a href={`mailto:${SITE.email}`}><RiMailLine /> {SITE.email}</a>
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}><RiPhoneLine /> {SITE.phone}</a>
              <a
                href={whatsappUrl("Hello Edura, I would like to speak with your team about my school.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiWhatsappLine /> WhatsApp sales
              </a>
              <span>A product of {SITE.company}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Edura. A product of {SITE.company}. All rights reserved.</p>
          <div className="footer-legal">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
            <span>Built for schools that want more.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
