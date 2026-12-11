"use client";

import { useState } from "react";
import {
  RiMailLine,
  RiWhatsappLine,
} from "react-icons/ri";
import { SITE, mailtoUrl, whatsappUrl } from "../../lib/site";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");

  const text = `Hello Edura,\n\nName: ${form.name || "—"}\nEmail: ${form.email || "—"}\n\n${form.message || "I would like to speak with the Edura team."}`;

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please enter your name and a short message.");
      return;
    }
    setError("");
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="contact-short-form" onSubmit={submit}>
      <h3>Send a message</h3>
      <input
        placeholder="Your name *"
        value={form.name}
        onChange={(event) => setForm({ ...form, name: event.target.value })}
      />
      <input
        type="email"
        placeholder="Your email"
        value={form.email}
        onChange={(event) => setForm({ ...form, email: event.target.value })}
      />
      <textarea
        rows={4}
        placeholder="How can we help? *"
        value={form.message}
        onChange={(event) => setForm({ ...form, message: event.target.value })}
      />
      {error ? <p className="demo-error">{error}</p> : null}
      <button type="submit" className="btn btn-gold">
        <RiWhatsappLine /> Send via WhatsApp
      </button>
      <a
        className="contact-form-mail"
        href={mailtoUrl("Edura website enquiry", text)}
      >
        <RiMailLine /> Or email {SITE.email}
      </a>
    </form>
  );
}
