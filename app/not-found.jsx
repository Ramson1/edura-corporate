import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <span className="not-found-code">404</span>
        <h1>That page is not part of this journey.</h1>
        <p>
          The page may have moved. Use one of the links below to get back to the
          Edura platform, solutions or sales team.
        </p>
        <div className="page-hero-actions">
          <Link href="/" className="btn btn-primary">
            Back home <RiArrowRightLine />
          </Link>
          <Link href="/solutions" className="btn btn-outline">
            Explore solutions
          </Link>
        </div>
      </div>
    </section>
  );
}
