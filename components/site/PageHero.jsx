import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";

export default function PageHero({
  kicker,
  title,
  body,
  primary,
  secondary,
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        {kicker ? <span className="eyebrow">{kicker}</span> : null}
        <h1>{title}</h1>
        {body ? <p>{body}</p> : null}
        {primary || secondary ? (
          <div className="page-hero-actions">
            {primary ? (
              <Link href={primary.href} className="btn btn-primary">
                {primary.label} <RiArrowRightLine />
              </Link>
            ) : null}
            {secondary ? (
              <Link href={secondary.href} className="btn btn-outline">
                {secondary.label}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
