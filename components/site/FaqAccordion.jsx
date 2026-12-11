"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { RiAddLine, RiSubtractLine } from "react-icons/ri";
import { FAQS } from "../../lib/site";

export default function FaqAccordion() {
  const [openKey, setOpenKey] = useState("0-0");

  return (
    <div className="faq-wrap">
      {FAQS.map((group, groupIndex) => (
        <div className="faq-group" key={group.category}>
          <h2>{group.category}</h2>
          <div className="faq-list">
            {group.items.map((item, index) => {
              const key = `${groupIndex}-${index}`;
              const open = openKey === key;
              return (
                <div className={`faq-item ${open ? "open" : ""}`} key={item.q}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenKey(open ? "" : key)}
                  >
                    <span>{item.q}</span>
                    {open ? <RiSubtractLine /> : <RiAddLine />}
                  </button>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="faq-answer"
                      >
                        <p>{item.a}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
