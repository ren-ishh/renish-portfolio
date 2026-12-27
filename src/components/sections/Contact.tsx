"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { siteConfig } from "@/lib/data";

const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "error">("ready");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!service || !template || !publicKey) {
      const data = new FormData(form);
      const body = `${data.get("message")}\n\n${data.get("from_name")}\n${data.get("reply_to")}`;
      window.location.href = `mailto:${siteConfig.email}?subject=Portfolio%20inquiry&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(service, template, form, { publicKey });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section">
      <div className="wrap split">
        <div>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <p>I’m open to internships and collaborations. Tell me what you’re working on.</p>
          <a className="link" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email} <ArrowUpRight size={20} />
          </a>
        </div>
        <form
          onSubmit={submit}
          onChange={() => {
            if (status !== "sending") setStatus("ready");
          }}
        >
          <input type="hidden" name="to_name" value={siteConfig.fullName} />
          <label>
            Name
            <input name="from_name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Email
            <input type="email" name="reply_to" autoComplete="email" required maxLength={254} />
          </label>
          <label>
            Message
            <textarea rows={4} name="message" required maxLength={1800} />
          </label>
          <button disabled={status === "sending"} className="pill">
            {status === "sending"
              ? "Sending…"
              : service && template && publicKey
                ? "Send message"
                : "Open email app"}
            <Send size={16} />
          </button>
          <span role="status">
            {status === "sent"
              ? "Message sent. Thanks for reaching out!"
              : status === "error"
                ? "Couldn’t send. Please email me directly."
                : ""}
          </span>
        </form>
      </div>
    </section>
  );
}
