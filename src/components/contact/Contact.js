import React, { useState, useRef } from "react";
import "./Contact.css";
import co from "../../Assets/contact-img.svg";
import emailjs from "@emailjs/browser";
import { MdOutlineDownloadDone } from "react-icons/md";
import { AnimatedSection, AnimItem } from "../SectionAnim";

const SERVICE_ID = "service_1gbuiin";
const TEMPLATE_ID = "template_vyzc13j";
const PUBLIC_KEY = "MbDblTO-jQld3Z5tl";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY).then(
      () => {
        setStatus("sent");
        e.target.reset();
        setTimeout(() => setStatus("idle"), 4000);
      },
      () => {
        setStatus("error");
      }
    );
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
