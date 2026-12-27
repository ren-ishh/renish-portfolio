"use client";

import { useState, type FormEvent } from "react";
import Modal from "../shared/Modal";
import { Check, Copy, Send } from "lucide-react";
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

  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy my email address", siteConfig.email);
    }
  }

  return (
    <section id="contact" className="wrap content">
      <div className="postcard glass">
        <div>
          <h2>
            Let’s <em>talk.</em>
          </h2>
          <p>Open to internships and collaborations.</p>
          <div className="links">
            <button
              className="pill"
              onClick={() => {
                setOpen(true);
                setStatus("ready");
              }}
              aria-haspopup="dialog"
            >
              Write a message <Send size={16} />
            </button>
            <div className="email">
              <a href={"mailto:" + siteConfig.email}>{siteConfig.email}</a>
              <button
                className="icon-btn glass"
                aria-label={copied ? "Email copied" : "Copy email address"}
                onClick={copy}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>
          </div>
        </div>
        <div className="stamp-side" aria-hidden="true">
          <div className="stamp">
            <span>INDIA</span>
          </div>
          <svg viewBox="0 0 120 60" fill="none" stroke="currentColor" strokeWidth="1.5">
            {[0, 8, 16, 24].map((n) => (
              <path
                key={n}
                transform={"translate(0 " + n + ")"}
                d="M2 16 Q16 7 34 16 T65 16 T96 16 T127 16"
              />
            ))}
          </svg>
          <div className="signature">Renish R</div>
          <small>Punjab, India</small>
        </div>
      </div>
      {open && (
        <Modal close={() => setOpen(false)}>
          <h2 id="detail-title">Write to Renish</h2>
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
        </Modal>
      )}
    </section>
  );
}
