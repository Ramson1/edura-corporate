"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import BrowserFrame from "./BrowserFrame";

const TABS = [
  {
    id: "dashboard",
    label: "Dashboard",
    image: "/screens/admin-dashboard.png",
    url: "admin.edura.online",
    alt: "Edura admin dashboard showing notifications, enquiries and school totals",
    caption: "The school at a glance",
    note: "Notifications, enquiries, staff, students and payments in one view.",
  },
  {
    id: "payments",
    label: "Fees & payments",
    image: "/screens/admin-payments.png",
    url: "admin.edura.online/payments",
    alt: "Edura full payment record with receipts, terms and export",
    caption: "Every payment, one record",
    note: "Search, filter, print receipts or export the term's payment record.",
  },
  {
    id: "attendance",
    label: "Attendance",
    image: "/screens/attendance.png",
    url: "admin.edura.online/attendance",
    alt: "Edura attendance page with QR check-in and manual attendance",
    caption: "Fast daily attendance",
    note: "QR check-in or manual marking for students and staff.",
  },
  {
    id: "results",
    label: "Results",
    image: "/screens/student-results.png",
    url: "student.edura.online/results",
    alt: "Edura student portal results page",
    caption: "Results students can see",
    note: "Published results, subject grades and term performance in the portal.",
  },
  {
    id: "staff",
    label: "Staff workspace",
    image: "/screens/staff-home.png",
    url: "staff.edura.online",
    alt: "Edura staff portal home page",
    caption: "A scoped workspace for teachers",
    note: "Classes, subjects, results, lesson plans and assignments in one place.",
  },
  {
    id: "inventory",
    label: "Inventory",
    image: "/screens/inventory.png",
    url: "inventory.edura.local",
    alt: "Edura inventory desktop app stock view",
    caption: "Resources under control",
    note: "Stock levels, restocking and issues — online or on the desktop app.",
  },
  {
    id: "cbt",
    label: "Offline CBT",
    image: "/screens/cbt.png",
    url: "exam room · local",
    alt: "Edura offline CBT exam room",
    caption: "Exams that keep running",
    note: "Download papers and students, run the exam room, sync when back online.",
  },
];

export default function ProductTabs() {
  const [active, setActive] = useState(TABS[0].id);
  const tab = TABS.find((entry) => entry.id === active) || TABS[0];

  return (
    <div className="product-tabs">
      <div className="tabs" aria-label="Product screens">
        {TABS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            aria-pressed={active === entry.id}
            className={`tab ${active === entry.id ? "active" : ""}`}
            onClick={() => setActive(entry.id)}
          >
            {entry.label}
          </button>
        ))}
      </div>

      <div className="tabs-panel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <BrowserFrame
              src={tab.image}
              alt={tab.alt}
              url={tab.url}
              sizes="(max-width: 900px) 100vw, 1100px"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="tabs-caption">
        <strong>{tab.caption}</strong>
        <span>{tab.note}</span>
      </div>
      <p className="tabs-note">Screens show sample data from a demo school.</p>
    </div>
  );
}
