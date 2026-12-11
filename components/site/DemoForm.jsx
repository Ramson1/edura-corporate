"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  RiArrowRightLine,
  RiCheckLine,
  RiFileCopyLine,
  RiMailLine,
  RiWhatsappLine,
} from "react-icons/ri";
import { SITE, mailtoUrl, whatsappUrl } from "../../lib/site";

const INTERESTS = [
  "School website",
  "Fee collection",
  "CBT / exams",
  "Inventory",
  "Attendance",
  "Parent portal",
  "Full platform",
];

const EMPTY = {
  school: "",
  name: "",
  role: "",
  email: "",
  phone: "",
  population: "",
  date: "",
  message: "",
};

export default function DemoForm() {
  const [form, setForm] = useState(EMPTY);
  const [interests, setInterests] = useState(["School website", "Full platform"]);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const message = useMemo(() => {
    const lines = [
      "Hello Edura, I would like to request a demo.",
      "",
      `School: ${form.school || "—"}`,
      `Name: ${form.name || "—"}`,
      `Role: ${form.role || "—"}`,
      `Email: ${form.email || "—"}`,
      `Phone: ${form.phone || "—"}`,
      `Approximate student population: ${form.population || "—"}`,
      `Preferred demo date/time: ${form.date || "Any suitable time"}`,
      `Interested in: ${interests.length ? interests.join(", ") : "—"}`,
      "",
      `What we would like to improve: ${form.message || "—"}`,
      "",
      "Sent from the Edura website.",
    ];
    return lines.join("\n");
  }, [form, interests]);

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const toggleInterest = (interest) => {
    setInterests((current) =>
      current.includes(interest) ? current.filter((entry) => entry !== interest) : [...current, interest]
    );
  };

  const submit = (event) => {
    event.preventDefault();
    if (!form.school.trim() || !form.name.trim() || !form.phone.trim()) {
      setError("Please enter the school name, your name and a phone number so we can follow up.");
      return;
    }
    setError("");
    setSent(true);
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setError("");
      setSent(true);
    } catch {
      setError("Could not copy automatically. Please select the text in the email option.");
    }
  };

  return (
    <div className="demo-form-card" id="demo-form">
      <div className="demo-form-head">
        <span className="eyebrow">Request a demo</span>
        <h2>Tell us about your school.</h2>
        <p>
          We will prepare a WhatsApp message with your details. Review it, press send, and the Edura team will follow up personally.
        </p>
      </div>

      <form onSubmit={submit} className="demo-form">
        <div className="demo-form-grid">
          <label>
            <span>School name *</span>
            <input value={form.school} onChange={set("school")} placeholder="e.g. Bright Future Academy" required />
          </label>
          <label>
            <span>Your full name *</span>
            <input value={form.name} onChange={set("name")} placeholder="Your name" required />
          </label>
          <label>
            <span>Your role</span>
            <select value={form.role} onChange={set("role")}>
              <option value="">Select role</option>
              <option>School proprietor / owner</option>
              <option>Director</option>
              <option>Principal / head teacher</option>
              <option>School administrator</option>
              <option>Bursar / accountant</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            <span>Official email</span>
            <input type="email" value={form.email} onChange={set("email")} placeholder="you@school.com" />
          </label>
          <label>
            <span>Phone / WhatsApp *</span>
            <input value={form.phone} onChange={set("phone")} placeholder="+234 ..." required />
          </label>
          <label>
            <span>Approximate student population</span>
            <select value={form.population} onChange={set("population")}>
              <option value="">Select range</option>
              <option>Under 100 students</option>
              <option>100 – 300 students</option>
              <option>301 – 600 students</option>
              <option>601 – 1,000 students</option>
              <option>Over 1,000 students</option>
            </select>
          </label>
          <label>
            <span>Preferred demo date / time</span>
            <input type="datetime-local" value={form.date} onChange={set("date")} />
          </label>
        </div>

        <div className="demo-interests">
          <span>What would you like to improve?</span>
          <div>
            {INTERESTS.map((interest) => (
              <button
                key={interest}
                type="button"
                className={interests.includes(interest) ? "active" : ""}
                onClick={() => toggleInterest(interest)}
              >
                {interests.includes(interest) ? <RiCheckLine /> : null}
                {interest}
              </button>
            ))}
          </div>
        </div>

        <label className="demo-message">
          <span>Anything else we should know?</span>
          <textarea
            rows={4}
            value={form.message}
            onChange={set("message")}
            placeholder="Current challenges, modules you care about, or questions for the demo."
          />
        </label>

        {error ? <p className="demo-error">{error}</p> : null}
        {sent ? (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="demo-sent">
            Your request has been prepared. If the WhatsApp window did not open, use the email button below.
          </motion.p>
        ) : null}

        <div className="demo-submit-row">
          <button type="submit" className="btn btn-gold demo-submit">
            Send request via WhatsApp <RiWhatsappLine />
          </button>
          <a className="btn btn-outline-dark" href={mailtoUrl("Edura demo request", message)}>
            Email instead <RiMailLine />
          </a>
          <button type="button" className="demo-copy" onClick={copyMessage}>
            <RiFileCopyLine /> Copy details
          </button>
        </div>
        <p className="demo-privacy">
          Your details are used only to respond to this enquiry. You can also reach us directly at{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </form>
    </div>
  );
}
