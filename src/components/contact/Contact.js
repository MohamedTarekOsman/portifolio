import React, { useState, useRef } from "react";
import "./Contact.css";
import co from "../../Assets/contact-img.svg";
import { MdOutlineDownloadDone } from "react-icons/md";
import { AnimatedSection, AnimItem } from "../SectionAnim";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const form = useRef();

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    const data = new FormData(form.current);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          firstName: data.get("firstName"),
          lastName: data.get("lastName"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
          botcheck: data.get("botcheck"),
        }),
      });

      const result = await res.json().catch(() => ({}));

      if (res.ok && result.ok) {
        setStatus("sent");
        form.current.reset();
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <AnimatedSection className="contact-section" id="contact">
      <div className="contact-inner">
        <div className="contact-aside">
          <AnimItem index={0}>
            <img src={co} alt="" className="contact_image" />
          </AnimItem>
          <AnimItem className="anim-head" index={1}>
            <h2 className="contact-heading">
              Get In <span className="purple">Touch</span>
            </h2>
          </AnimItem>
        </div>

        <AnimItem as="form" index={2} className="contact-form" ref={form} onSubmit={sendEmail}>
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: "absolute", left: "-9999px", opacity: 0 }}
          />

          <div className="contact-row">
            <div className="contact-field">
              <label htmlFor="firstName">First name</label>
              <input
                className="contact-input"
                type="text"
                id="firstName"
                name="firstName"
                autoComplete="given-name"
                placeholder="Mohamed"
                required
              />
            </div>
            <div className="contact-field">
              <label htmlFor="lastName">Last name</label>
              <input
                className="contact-input"
                type="text"
                id="lastName"
                name="lastName"
                autoComplete="family-name"
                placeholder="Tarek"
                required
              />
            </div>
          </div>

          <div className="contact-row">
            <div className="contact-field">
              <label htmlFor="email">Email</label>
              <input
                className="contact-input"
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="contact-field">
              <label htmlFor="phone">
                Phone <span className="contact-optional">(optional)</span>
              </label>
              <input
                className="contact-input"
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                placeholder="+20 100 000 0000"
              />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="message">Message</label>
            <textarea
              className="contact-input contact-textarea"
              id="message"
              name="message"
              rows="5"
              placeholder="What would you like to talk about?"
              required
            />
          </div>

          <button
            className="contact_submit"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" && "Sending..."}
            {status === "sent" && (
              <span>
                Sent <MdOutlineDownloadDone aria-hidden="true" />
              </span>
            )}
            {(status === "idle" || status === "error") && "Send"}
          </button>

          <p className="contact-status" role="status" aria-live="polite">
            {status === "sent" && "Your message was sent. Thanks for reaching out."}
            {status === "error" &&
              "Something went wrong and the message was not sent. Please try again."}
          </p>
        </AnimItem>
      </div>
    </AnimatedSection>
  );
}
