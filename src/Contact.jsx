import { useState } from "react";
import { contact, socialLinks } from "./portfolioData";
import { institutionalLinks } from "./institutionalLinks";
import "./Contact.css";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    if (formData.get("_gotcha")) {
      setStatus("blocked");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        let message = `The message service returned an error (${response.status}).`;
        if (response.headers.get("content-type")?.includes("application/json")) {
          const result = await response.json();
          if (Array.isArray(result.errors) && result.errors.length > 0) {
            message = result.errors.map((item) => item.message).join(", ");
          }
        }
        throw new Error(message);
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "The message could not be sent. Please try again later.",
      );
    }
  }

  return (
    <section className="contact-section content-section section-alt section-anchor" id="contact">
      <div className="page-container contact-container">
        <div className="contact-copy">
          <SectionHeading
            eyebrow="08 — CONTACT"
            title="Start a conversation"
            description="For employment, consultancy, research collaborations, and project opportunities, send a message."
          />
          <p>
            I welcome thoughtful conversations about technology, data,
            research, and ways to build useful digital solutions.
          </p>
          <p className="contact-email-note">
            Public email:{" "}
            {contact.email || "available on request; address pending confirmation"}
          </p>

          <div className="contact-socials" aria-label="Professional profiles">
            {socialLinks.map((social) => (
              <a
                href={social.url}
                key={social.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-form-card">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-heading">
              <p className="eyebrow">MESSAGE FORM</p>
              <h3>Send an enquiry</h3>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                required
                disabled={status === "sending"}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={150}
                required
                disabled={status === "sending"}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                maxLength={150}
                required
                disabled={status === "sending"}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                minLength={10}
                maxLength={5000}
                required
                disabled={status === "sending"}
              />
            </div>

            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                name="_gotcha"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <button
              className="button button-primary contact-submit"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send message"}
              {status !== "sending" && <span aria-hidden="true">↗</span>}
            </button>

            {status === "success" && (
              <p className="form-feedback is-success" role="status">
                Message sent. Thank you for getting in touch.
              </p>
            )}
            {status === "blocked" && (
              <p className="form-feedback is-error" role="status">
                This submission was flagged as spam and was not sent.
              </p>
            )}
            {status === "error" && (
              <p className="form-feedback is-error" role="alert">
                Message not sent: {errorMessage}
              </p>
            )}
            <p className="contact-privacy">
              The form is processed by{" "}
              <a
                className="site-link"
                href={institutionalLinks.formspree.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Formspree ↗
              </a>
              . Details are used to respond to your enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
