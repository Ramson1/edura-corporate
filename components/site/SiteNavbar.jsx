"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { RiCloseLine, RiMenu3Line, RiWhatsappLine, RiArrowRightLine } from "react-icons/ri";
import { NAV_LINKS, SITE, whatsappUrl } from "../../lib/site";

export default function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="Edura home">
          <Image className="brand-mark" src="/logo.png" alt="" width={43} height={43} priority />
          <span className="brand-text">
            <strong>EDURA</strong>
            <small>School management ecosystem</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname.startsWith(link.href) ? "active" : ""}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="nav-wa"
            href={whatsappUrl("Hello Edura, I would like to speak with your team about my school.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Edura on WhatsApp"
          >
            <RiWhatsappLine />
          </a>
          <Link href="/demo" className="btn btn-primary btn-sm nav-demo">
            Book a demo <RiArrowRightLine />
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <RiCloseLine /> : <RiMenu3Line />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="mobile-menu"
          >
            <div className="container">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                  <RiArrowRightLine />
                </Link>
              ))}
              <Link href="/faq" onClick={() => setOpen(false)}>
                FAQ
                <RiArrowRightLine />
              </Link>
              <Link href="/demo" className="btn btn-primary" onClick={() => setOpen(false)}>
                Book a free demo <RiArrowRightLine />
              </Link>
              <a
                href={whatsappUrl("Hello Edura, I would like to speak with your team about my school.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-menu-note"
              >
                WhatsApp sales: {SITE.whatsappDisplay}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
