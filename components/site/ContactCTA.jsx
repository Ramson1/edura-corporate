import Link from "next/link";
import {
  RiArrowRightLine,
  RiMailLine,
  RiWhatsappLine,
} from "react-icons/ri";
import { SITE, whatsappUrl } from "../../lib/site";

export default function ContactCTA({
  title = "Ready to run a smarter school?",
  subtitle = "See Edura with your school's real workflows, fee structure and priorities. We will show you what fits.",
  compact = false,
}) {
  return (
    <section className={`cta-band ${compact ? "cta-band--compact" : ""}`}>
      <div className="container cta-inner">
        <div className="cta-copy">
          <span className="eyebrow">Let&apos;s talk</span>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className="cta-actions">
          <Link href="/demo" className="btn btn-gold">
            Book a free demo <RiArrowRightLine />
          </Link>
          <a
            href={whatsappUrl("Hello Edura, I would like to speak with your team about my school.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light"
          >
            <RiWhatsappLine /> WhatsApp sales
          </a>
          <a href={`mailto:${SITE.email}`} className="cta-mail">
            <RiMailLine /> {SITE.email}
          </a>
        </div>
      </div>
    </section>
  );
}
